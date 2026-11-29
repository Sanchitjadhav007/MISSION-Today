import {useState} from 'react';import Calendar from '../components/Calendar';import {ds} from '../utils';
export default function AddTask({tasks,onAdd}){
 const [title,setTitle]=useState(''),[date,setDate]=useState(ds(new Date())),[open,setOpen]=useState(false);
 const [rm,setRm]=useState(false),[rt,setRt]=useState('09:00'),[pn,setPn]=useState(false),[ok,setOk]=useState(''),[adding,setAdding]=useState(false);
 const [openTime,setOpenTime]=useState(false);
 const [hour,minute]=rt.split(':').map(Number);
 const displayHour=hour%12||12;
 const period=hour>=12?'PM':'AM';
 const selectTime=(nextHour,nextMinute,nextPeriod)=>{
  let h=nextHour%12+(nextPeriod==='PM'?12:0);
  setRt(`${String(h).padStart(2,'0')}:${String(nextMinute).padStart(2,'0')}`);
 };
 const setPeriod=nextPeriod=>selectTime(displayHour,minute,nextPeriod);
 const add=async()=>{if(!title.trim()||adding)return;setAdding(true);try{const result=await onAdd({id:Date.now(),title:title.trim(),date,pinned:pn,status:'todo',notes:'',draw:'',timer:1500,remind:rm?rt:''});setTitle('');setOk(result==='scheduled'?'✔ Task added and reminder scheduled':result==='browser-scheduled'?'✔ Task added; reminder will notify while this page is open':result==='inexact'?'✔ Task added; reminder may be delayed by device settings':result==='permission-denied'?'Task added, but notifications are blocked. Allow them in device settings.':result==='unsupported'?'Task added, but notifications are not supported in this browser.':result==='past'?'Task added without a reminder because its time has passed.':result==='invalid'?'Task added without a reminder because its date or time is invalid.':'✔ Task added')}catch(error){console.error('Task added, but its reminder could not be scheduled',error);setTitle('');setOk(`Task added, but the reminder could not be scheduled: ${error instanceof Error?error.message:String(error)}`)}finally{setAdding(false)}};
 return <>
  <h2>➕ Add Task</h2>
  <div className="card">
   <label>Task title</label><input type="text" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Write blog post"/><br/><br/>
   <label>Date</label>
   <div style={{position:'relative'}}>
    <button className="btn" onClick={()=>setOpen(!open)}>📅 {date}</button>
    {open&&<div className="pop"><Calendar small sel={date} tasks={tasks} onPick={d=>{setDate(d);setOpen(false)}}/></div>}
   </div><br/>
   <label><input type="checkbox" checked={rm} onChange={e=>setRm(e.target.checked)}/> ⏰ Set reminder</label>{' '}
   {rm&&<div className="time-picker">
    <button type="button" className="time-trigger" onClick={()=>setOpenTime(!openTime)}>{`${String(displayHour).padStart(2,'0')}:${String(minute).padStart(2,'0')} ${period}`}</button>
    {openTime&&<div className="time-popover">
     <div className="time-columns">
      <label>Hour<select value={displayHour} onChange={e=>selectTime(Number(e.target.value),minute,period)}>{Array.from({length:12},(_,i)=>i+1).map(h=><option key={h} value={h}>{String(h).padStart(2,'0')}</option>)}</select></label>
      <label>Minute<select value={minute} onChange={e=>selectTime(displayHour,Number(e.target.value),period)}>{Array.from({length:60},(_,i)=>i).map(m=><option key={m} value={m}>{String(m).padStart(2,'0')}</option>)}</select></label>
      <label>Period<select value={period} onChange={e=>setPeriod(e.target.value)}><option value="AM">AM</option><option value="PM">PM</option></select></label>
     </div>
     <button type="button" className="btn p time-done" onClick={()=>setOpenTime(false)}>Done</button>
    </div>}
   </div>}<br/><br/>
   <label><input type="checkbox" checked={pn} onChange={e=>setPn(e.target.checked)}/> 📌 Pin this task</label><br/><br/>
   <button className="btn p" onClick={add} disabled={adding}>{adding?'Adding…':'Add task'}</button> <span id="ok">{ok}</span>
  </div>
 </>;
}
