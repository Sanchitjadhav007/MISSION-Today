import {Capacitor} from '@capacitor/core';
import {LocalNotifications} from '@capacitor/local-notifications';

const MAX_NOTIFICATION_ID=2147483647;
const REMINDER_SOURCE='mission-task-reminder';
const browserTimers=new Map();
let reminderSyncQueue=Promise.resolve();

export const reminderDate=task=>{
 const dateMatch=/^(\d{4})-(\d{2})-(\d{2})$/.exec(task.date||'');
 const timeMatch=/^(\d{2}):(\d{2})$/.exec(task.remind||'');
 if(!dateMatch||!timeMatch)return null;
 const [,year,month,day]=dateMatch.map(Number);
 const [,hour,minute]=timeMatch.map(Number);
 const result=new Date(year,month-1,day,hour,minute);
 if(result.getFullYear()!==year||result.getMonth()!==month-1||result.getDate()!==day||result.getHours()!==hour||result.getMinutes()!==minute)return null;
 return result;
};

const hashedNotificationId=value=>{
 let hash=2166136261;
 for(const char of String(value))hash=Math.imul(hash^char.charCodeAt(0),16777619);
 return (hash>>>0)%MAX_NOTIFICATION_ID+1;
};

export const assignReminderIds=tasks=>{
 const used=new Set();
 return tasks.map(task=>{
  let reminderId=Number.isInteger(task.reminderId)&&task.reminderId>0&&task.reminderId<=MAX_NOTIFICATION_ID?task.reminderId:hashedNotificationId(task.id);
  while(used.has(reminderId))reminderId=reminderId===MAX_NOTIFICATION_ID?1:reminderId+1;
  used.add(reminderId);
  return task.reminderId===reminderId?task:{...task,reminderId};
 });
};

export const nextReminderId=tasks=>{
 const used=new Set(assignReminderIds(tasks).map(task=>task.reminderId));
 let id=1;
 while(used.has(id))id=id===MAX_NOTIFICATION_ID?1:id+1;
 return id;
};

export const requestReminderPermission=async()=>{
 if(Capacitor.isNativePlatform()){
  const current=await LocalNotifications.checkPermissions();
  if(current.display==='granted')return 'granted';
  return (await LocalNotifications.requestPermissions()).display;
 }
 if(typeof Notification==='undefined')return 'unsupported';
 if(Notification.permission==='granted'||Notification.permission==='denied')return Notification.permission;
 return Notification.requestPermission();
};

const upcomingReminders=tasks=>tasks
 .filter(task=>task.remind&&task.status!=='done')
 .map(task=>({task,at:reminderDate(task)}))
 .filter(({at})=>at&&at.getTime()>Date.now());

const clearBrowserReminders=()=>{
 for(const timer of browserTimers.values())window.clearTimeout(timer);
 browserTimers.clear();
};

const scheduleBrowserReminder=({task,at})=>{
 const key=String(task.id);
 const notify=()=>{
  const remaining=at.getTime()-Date.now();
  if(remaining>0){
   browserTimers.set(key,window.setTimeout(notify,Math.min(remaining,MAX_NOTIFICATION_ID)));
   return;
  }
  browserTimers.delete(key);
  try{
   new Notification(task.title,{body:'Your task reminder is due now.',tag:`task-reminder-${key}`});
  }catch(error){
   console.error('Failed to display task reminder notification',error);
  }
 };
 notify();
};

const reconcileReminders=async tasks=>{
 const upcoming=upcomingReminders(tasks);
 if(Capacitor.isNativePlatform()){
  const pending=await LocalNotifications.getPending();
  const existing=pending.notifications.filter(notification=>notification.extra?.source===REMINDER_SOURCE);
  if(existing.length)await LocalNotifications.cancel({notifications:existing.map(({id})=>({id}))});
  if(!upcoming.length)return 'scheduled';
  const permission=await LocalNotifications.checkPermissions();
  if(permission.display!=='granted')return 'permission-denied';
  const result=await LocalNotifications.schedule({notifications:upcoming.map(({task,at})=>({
   id:task.reminderId,
   title:'Task reminder',
   body:`It's time to work on "${task.title}".`,
   schedule:{at,allowWhileIdle:true},
   channelId:'default',
   extra:{source:REMINDER_SOURCE,taskId:String(task.id)}
  }))});
  return result.warning?'inexact':'scheduled';
 }

 clearBrowserReminders();
 if(!upcoming.length)return 'scheduled';
 if(typeof Notification==='undefined')return 'unsupported';
 if(Notification.permission!=='granted')return 'permission-denied';
 upcoming.forEach(scheduleBrowserReminder);
 return 'browser-scheduled';
};

export const syncReminders=tasks=>{
 const current=reminderSyncQueue.then(()=>reconcileReminders(tasks),()=>reconcileReminders(tasks));
 reminderSyncQueue=current.catch(()=>{});
 return current;
};
