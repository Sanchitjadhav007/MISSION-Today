export default function TaskCard({t,onAct}){
 return <div className={'task '+t.status}>
  <div className="tt" onClick={()=>onAct(t,'open')}>{t.title}
   {t.pinned&&<span className="badge">📌</span>}
   {t.status==='doing'&&<span className="badge">Doing</span>}
   {t.status==='done'&&<span className="badge" style={{background:'#7ad9a3',color:'#202124'}}>Done</span>}
  </div>
  <div className="meta">📅 {t.date}{t.remind&&` · ⏰ ${t.remind}`}</div>
  <div className="acts">
   <button className="btn" onClick={()=>onAct(t,'pin')}>{t.pinned?'Unpin':'Pin'}</button>
   <button className="btn" onClick={()=>onAct(t,'upd')}>Update</button>
   <button className="btn" onClick={()=>onAct(t,'doing')}>▶ Doing now</button>
   <button className="btn" onClick={()=>onAct(t,'done')}>✔ Done</button>
   <button className="btn d" onClick={()=>onAct(t,'del')}>Delete</button>
  </div>
 </div>;
}
