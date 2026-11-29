export const pad=n=>String(n).padStart(2,'0');
export const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
export const NAV=[['home','🏠 Home'],['add','➕ Add Task'],['pinned','📌 Pinned'],['music','🎵 Music'],['games','🎮 Games']];
// Mood by number of active (not done) tasks
export const moodFor=n=>n<=2?'cosy':n<=5?'focus':'rage';
export const load=()=>{try{
 const saved=JSON.parse(localStorage.getItem('tf')||'null');
 if(!saved)return null;
 const premade=new Set(['Finish project report','Study React hooks','Grocery shopping']);
 return {...saved,tasks:(saved.tasks||[]).filter(task=>!(premade.has(task.title)&&(task.id===1||task.id===2||task.id===3)))};
}catch{return null}};
export const store=s=>{try{localStorage.setItem('tf',JSON.stringify(s))}catch{}};
