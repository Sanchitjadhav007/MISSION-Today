import Calendar from '../components/Calendar';import TaskCard from '../components/TaskCard';
export default function Home({tasks,selDate,setSelDate,onAct}){
 const ts=tasks.filter(t=>t.date===selDate);
 return <>
  <h2>📅 Calendar</h2>
  <Calendar id="cal" sel={selDate} onPick={setSelDate} tasks={tasks}/>
  <h3>Tasks on {selDate}</h3>
  <div id="dl">{ts.length?ts.map(t=><TaskCard key={t.id} t={t} onAct={onAct}/>):<div className="empty">No tasks on this date 🎉</div>}</div>
 </>;
}
