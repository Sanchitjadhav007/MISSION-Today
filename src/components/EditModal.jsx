import {useState} from 'react';
export default function EditModal({task,onSave,onClose}){
 const [title,setTitle]=useState(task.title),[date,setDate]=useState(task.date);
 return <div className="modal"><div className="card"><h3>Update task</h3>
  <input type="text" value={title} onChange={e=>setTitle(e.target.value)}/><br/><br/>
  <input type="text" value={date} onChange={e=>setDate(e.target.value)} placeholder="YYYY-MM-DD"/><br/><br/>
  <div className="bar"><span className="sp"/><button className="btn" onClick={onClose}>Cancel</button>
  <button className="btn p" onClick={()=>onSave({title:title||task.title,date:/^\d{4}-\d\d-\d\d$/.test(date)?date:task.date})}>Save</button></div>
 </div></div>;
}
