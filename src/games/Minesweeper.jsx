import {useState} from 'react';
const R=9,C=9,MINES=10;
const nbrs=i=>{const r=Math.floor(i/C),c=i%C,o=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const rr=r+a,cc=c+b;if(rr>=0&&rr<R&&cc>=0&&cc<C)o.push(rr*C+cc)}return o};
const fresh=()=>({cells:Array.from({length:R*C},()=>({m:false,o:false,f:false,n:0})),started:false,over:false,won:false});
const NUM=['','#4f6bff','#2fb36b','#e8341c','#a78bfa','#ff9a1f','#12b5d6','#4a3040','#888'];
export default function Minesweeper(){
 const [g,setG]=useState(fresh),[flagMode,setFlagMode]=useState(false);
 const flags=g.cells.filter(c=>c.f).length;
 const toggleFlag=i=>{if(g.over)return;const cells=g.cells.map(c=>({...c}));if(cells[i].o)return;cells[i].f=!cells[i].f;setG({...g,cells})};
 const reveal=i=>{
  if(g.over||g.cells[i].f||g.cells[i].o)return;
  const cells=g.cells.map(c=>({...c}));
  if(!g.started){const safe=[i,...nbrs(i)],ids=[...Array(R*C).keys()].filter(x=>!safe.includes(x)).sort(()=>Math.random()-.5).slice(0,MINES);
   ids.forEach(x=>cells[x].m=true);cells.forEach((c,x)=>c.n=nbrs(x).filter(y=>cells[y].m).length)}
  if(cells[i].m){cells.forEach(c=>{if(c.m)c.o=true});return setG({cells,started:true,over:true,won:false})}
  const st=[i];while(st.length){const x=st.pop();if(cells[x].o||cells[x].f)continue;cells[x].o=true;if(!cells[x].n)nbrs(x).forEach(y=>{if(!cells[y].o)st.push(y)})}
  const won=cells.every(c=>c.m||c.o);setG({cells,started:true,over:won,won});
 };
 const click=i=>flagMode?toggleFlag(i):reveal(i);
 return <div>
  <div className="bar"><b>💣 {MINES-flags}</b><span className="sp"/>
   <button className={'btn'+(flagMode?' p':'')} onClick={()=>setFlagMode(!flagMode)}>🚩 Flag mode {flagMode?'ON':'OFF'}</button>
   <button className="btn p" onClick={()=>setG(fresh())}>New game</button></div>
  <div className="board" style={{gridTemplateColumns:`repeat(${C},1fr)`,gap:4,maxWidth:380}}>
   {g.cells.map((c,i)=><button key={i} className="cell" onClick={()=>click(i)} onContextMenu={e=>{e.preventDefault();toggleFlag(i)}}
    style={{borderRadius:8,fontSize:'clamp(13px,4vw,20px)',background:c.o?(c.m?'#e5484d':'var(--glass)'):'var(--card)',color:NUM[c.n]||'var(--ink)'}}>
    {c.o?(c.m?'💣':c.n||''):c.f?'🚩':''}</button>)}
  </div>
  <p style={{textAlign:'center',fontWeight:700}}>{g.over?(g.won?'🎉 Cleared the field!':'💥 Boom! Try again'):'Tap to reveal · right-click or Flag mode to mark mines'}</p>
 </div>;
}
