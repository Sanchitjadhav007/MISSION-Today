import {useState,useEffect,useLayoutEffect,useRef} from 'react';
import useYouTube from './hooks/useYouTube';
import {NAV,ds,moodFor,load,store} from './utils';
import {assignReminderIds,nextReminderId,reminderDate,requestReminderPermission,syncReminders} from './reminders';
import Particles from './components/Particles';import EditModal from './components/EditModal';
import Games from './pages/Games';import Home from './pages/Home';import AddTask from './pages/AddTask';import Pinned from './pages/Pinned';import Music from './pages/Music';import TaskPage from './pages/TaskPage';
export default function App(){
 const [st,setSt]=useState(()=>{const initial=load()||{theme:'',mood:'',tasks:[]};return {...initial,tasks:assignReminderIds(initial.tasks||[])}});
 const [view,setView]=useState('home'),[openId,setOpenId]=useState(null),[selDate,setSelDate]=useState(ds(new Date()));
 const [editing,setEditing]=useState(null);
 const [aboutOpen,setAboutOpen]=useState(false);
 const pdfExporter=useRef(null);
 const [pdfExportReady,setPdfExportReady]=useState(false),[pdfExportError,setPdfExportError]=useState(false);
 useEffect(()=>store(st),[st]);
 useLayoutEffect(()=>{window.scrollTo(0,0)},[view]);
 const reminderKey=st.tasks.map(task=>`${task.id}:${task.reminderId}:${task.title}:${task.date}:${task.remind||''}:${task.status}`).join('|');
 useEffect(()=>{syncReminders(st.tasks).catch(error=>console.error('Failed to synchronize task reminders',error))},[reminderKey]);
 useEffect(()=>{if(view!=='task'||pdfExporter.current)return;let active=true;import('./exportPdf').then(({default:exportPdf})=>{if(active){pdfExporter.current=exportPdf;setPdfExportReady(true)}}).catch(error=>{console.error('Failed to load PDF export support',error);if(active)setPdfExportError(true)});return()=>{active=false}},[view]);
 const dark=st.theme?st.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
 const mood=st.mood||moodFor(st.tasks.filter(t=>t.status!=='done').length);
 useEffect(()=>{const r=document.documentElement;r.dataset.theme=dark?'dark':'light';r.dataset.mood=mood},[dark,mood]);
 const host=useRef(null),music=useYouTube(host);
 const setTasks=f=>setSt(s=>({...s,tasks:f(s.tasks)}));
 const update=(id,p)=>setTasks(ts=>ts.map(t=>t.id===id?{...t,...p}:t));
 const addTask=async task=>{
  const added={...task,reminderId:nextReminderId(st.tasks)};
  const tasks=[...st.tasks,added];
  setTasks(ts=>[...ts,added]);
  if(!added.remind)return 'added';
  const at=reminderDate(added);
  if(!at)return 'invalid';
  if(at.getTime()<=Date.now())return 'past';
  const permission=await requestReminderPermission();
  if(permission!=='granted')return permission==='unsupported'?'unsupported':'permission-denied';
  return syncReminders(tasks);
 };
 const onAct=(t,a)=>{
  if(a==='open'){setOpenId(t.id);setView('task')}
  else if(a==='pin')update(t.id,{pinned:!t.pinned});
  else if(a==='doing')update(t.id,{status:t.status==='doing'?'todo':'doing'});
  else if(a==='done')update(t.id,{status:t.status==='done'?'todo':'done'});
  else if(a==='del')setTasks(ts=>ts.filter(x=>x.id!==t.id));
  else if(a==='upd')setEditing(t)};
 const task=st.tasks.find(t=>t.id===openId);
 return <>
  <Particles mood={mood}/>
  <header><div className="logo">MISSION-Today</div>
   <div style={{display:'flex',gap:8}}>
    <select className="toggle" value={st.mood||'auto'} onChange={e=>setSt(s=>({...s,mood:e.target.value==='auto'?'':e.target.value}))}>
     <option value="auto">✨ Auto mood</option><option value="cosy">🌸 Cosy</option><option value="focus">🎯 Focus</option><option value="rage">🔥 Rage</option></select>
    <button className="toggle" onClick={()=>setSt(s=>({...s,theme:dark?'light':'dark'}))}>{dark?'☀️ Light':'🌙 Dark'}</button>
   </div></header>
  <nav>{NAV.map(([k,l])=><button key={k} className={view===k?'on':''} onClick={()=>setView(k)}>{l}</button>)}</nav>
  <main id="app" className={'v-'+(view==='music'?'m':view)}>
   <button className="about-trigger" type="button" aria-label="About this app" title="About this app" onClick={()=>setAboutOpen(true)}>i</button>
   {view==='home'&&<Home tasks={st.tasks} selDate={selDate} setSelDate={setSelDate} onAct={onAct}/>}
   {view==='pinned'&&<Pinned tasks={st.tasks} onAct={onAct}/>}
   {view==='add'&&<AddTask tasks={st.tasks} onAdd={addTask}/>}
   {view==='games'&&<Games/>}
   <div className={view==='music'?'':'offscreen'}><Music music={music} hostRef={host}/></div>
   {view==='task'&&task&&<TaskPage key={task.id} task={task} update={update} music={music} onBack={()=>setView('pinned')} onExport={pdfExporter.current} exportReady={pdfExportReady} exportError={pdfExportError}/>}
  </main>
  {editing&&<EditModal task={editing} onClose={()=>setEditing(null)} onSave={p=>{update(editing.id,p);setEditing(null)}}/>}
  {aboutOpen&&<div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget)setAboutOpen(false)}}>
   <section className="card about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title">
    <button className="about-close" type="button" aria-label="Close About" onClick={()=>setAboutOpen(false)}>×</button>
    <h2 id="about-title">About this app</h2>
    <h5>This Application is in DEMO . It is not released officialy for public use . </h5>
    <p>MISSION-Today helps you plan tasks by date, pin important work,
        track progress, set reminders, and focus with a timer.
        It also includes notes, drawing, music search, mini games,
        and PDF export.</p>
    <h3>Privacy</h3>
    <ul>
     <li>Tasks, preferences, and app settings are saved in local storage on this device.
         Clearing this app's browser or site data can remove them.</li>
     <li>Reminders use your device or browser notification service and require notification permission.</li>
     <li>Music searches use the YouTube Data API. Your search terms and API key are sent to Google;
         playing videos may connect to YouTube.</li>
    </ul>
    <h3>Policies</h3>
    <p>Use reminders and exported files at your discretion. 
       YouTube services and content are subject to Google's and YouTube's terms and privacy policies.</p>
       <h5>Application made by - Sanchit-Jadhav .   </h5>
   </section>
  </div>}
 </>;
}
