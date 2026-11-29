import TaskCard from '../components/TaskCard';
export default function Pinned({tasks,onAct}){
 const ts=tasks.filter(t=>t.pinned);
 return <><h2>📌 Pinned Tasks</h2>{ts.length?ts.map(t=><TaskCard key={t.id} t={t} onAct={onAct}/>):<div className="empty">No pinned tasks yet</div>}</>;
}
