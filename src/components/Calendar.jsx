import {useState} from 'react';import {ds} from '../utils';
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const dot=t=>t.status==='done'?'#7ad9a3':['var(--accent)','var(--accent2)','var(--ink2)'][t.id%3];
export default function Calendar({id,small,sel,onPick,tasks}){
 const n=new Date();const [y,setY]=useState(n.getFullYear()),[m,setM]=useState(n.getMonth());
 const prev=()=>m?setM(m-1):(setM(11),setY(y-1)),next=()=>m<11?setM(m+1):(setM(0),setY(y+1));
 const today=()=>{const t=new Date();setY(t.getFullYear());setM(t.getMonth());onPick(ds(t))};
 const f=new Date(y,m,1).getDay(),tk=ds(new Date());
 return <div id={id} className={'cal'+(small?' small':'')}>
  <div className="bar">
   <button className="btn" onClick={prev}>◀</button>
   <select style={{width:'auto'}} value={m} onChange={e=>setM(+e.target.value)}>{MN.map((x,i)=><option key={x} value={i}>{small?x.slice(0,3):x}</option>)}</select>
   <select style={{width:'auto'}} value={y} onChange={e=>setY(+e.target.value)}>{Array.from({length:21},(_,i)=>y-10+i).map(v=><option key={v}>{v}</option>)}</select>
   <button className="btn" onClick={next}>▶</button><span className="sp"/>
   <button className="btn p" onClick={today}>Today</button>
  </div>
  <div className="grid">
   {['S','M','T','W','T','F','S'].map((d,i)=><div key={i} className="dow">{d}</div>)}
   {Array.from({length:42},(_,i)=>{const d=new Date(y,m,1-f+i),k=ds(d),ts=tasks.filter(t=>t.date===k);
    return <button key={k} className={`day ${d.getMonth()!==m?'out':''} ${k===tk?'today':''} ${k===sel?'sel':''}`} onClick={()=>onPick(k)}>
     <b>{d.getDate()}</b>
     <span className="dots">{ts.slice(0,small?3:5).map(t=><i key={t.id} className="dot" style={{background:dot(t)}}/>)}</span>
     {!small&&ts.length>0&&<small>{ts.length} task{ts.length>1?'s':''}</small>}
    </button>})}
  </div>
 </div>;
}
