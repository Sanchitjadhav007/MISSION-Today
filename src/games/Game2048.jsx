import {useState,useEffect,useRef} from 'react';
const addTile=b=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!e.length)return b;const n=[...b];n[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4;return n};
const init=()=>addTile(addTile(Array(16).fill(0)));
const slide=row=>{const a=row.filter(Boolean);let s=0;for(let i=0;i<a.length-1;i++)if(a[i]===a[i+1]){a[i]*=2;s+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return[a,s]};
// d: 0 left, 1 right, 2 up, 3 down
const move=(b,d)=>{const out=[...b];let sc=0;for(let k=0;k<4;k++){const idx=[0,1,2,3].map(j=>d<2?k*4+j:j*4+k);if(d%2)idx.reverse();const[r,s]=slide(idx.map(i=>b[i]));sc+=s;idx.forEach((i,j)=>out[i]=r[j])}return[out,sc,out.some((v,i)=>v!==b[i])]};
export default function Game2048(){
 const [b,setB]=useState(init),[score,setScore]=useState(0),[best,setBest]=useState(0),t=useRef(null);
 const go=d=>setB(cur=>{const[n,s,ch]=move(cur,d);if(!ch)return cur;setScore(x=>{const v=x+s;setBest(bb=>Math.max(bb,v));return v});return addTile(n)});
 useEffect(()=>{const k=e=>{const d={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3}[e.key];if(d!==undefined){e.preventDefault();go(d)}};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[]);
 const over=[0,1,2,3].every(d=>!move(b,d)[2]);
 const reset=()=>{setB(init());setScore(0)};
 return <div>
  <div className="bar"><b>Score {score}</b><span className="meta" style={{margin:0}}>Best {best}</span><span className="sp"/><button className="btn p" onClick={reset}>New game</button></div>
  <div className="board" style={{gridTemplateColumns:'repeat(4,1fr)'}}
   onTouchStart={e=>t.current=[e.touches[0].clientX,e.touches[0].clientY]}
   onTouchEnd={e=>{if(!t.current)return;const dx=e.changedTouches[0].clientX-t.current[0],dy=e.changedTouches[0].clientY-t.current[1];if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;go(Math.abs(dx)>Math.abs(dy)?(dx>0?1:0):(dy>0?3:2))}}>
   {b.map((v,i)=><div key={i} className="cell" style={{background:v?`color-mix(in srgb,var(--accent) ${Math.min(100,18+Math.log2(v)*8)}%,var(--card))`:'var(--card)',color:v>=16?'var(--on)':'var(--ink)',fontSize:v>=1024?'clamp(14px,4vw,22px)':undefined}}>{v||''}</div>)}
  </div>
  <p className="meta" style={{textAlign:'center'}}>{over?'💥 No moves left — start a new game!':'Arrow keys or swipe to merge tiles.'}</p>
 </div>;
}
