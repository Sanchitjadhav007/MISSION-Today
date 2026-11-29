import {useState,useEffect} from 'react';
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win=b=>{for(const[a,c,d]of L)if(b[a]&&b[a]===b[c]&&b[a]===b[d])return b[a];return b.every(Boolean)?'draw':null};
const free=b=>b.map((v,i)=>v?null:i).filter(i=>i!==null);
const mm=(b,p)=>{const w=win(b);if(w==='O')return 1;if(w==='X')return -1;if(w==='draw')return 0;const s=free(b).map(i=>{const n=[...b];n[i]=p;return mm(n,p==='O'?'X':'O')});return p==='O'?Math.max(...s):Math.min(...s)};
const ai=b=>{const e=free(b);if(Math.random()<.25)return e[Math.floor(Math.random()*e.length)];let best=-2,bi=e[0];for(const i of e){const n=[...b];n[i]='O';const s=mm(n,'X');if(s>best){best=s;bi=i}}return bi};
export default function TicTacToe(){
 const [b,setB]=useState(Array(9).fill('')),[tally,setTally]=useState({X:0,O:0,draw:0});
 const r=win(b);
 useEffect(()=>{if(r){setTally(t=>({...t,[r]:t[r]+1}));return}
  if(b.filter(Boolean).length%2===1){const t=setTimeout(()=>setB(cur=>{const n=[...cur];n[ai(cur)]='O';return n}),350);return()=>clearTimeout(t)}},[b]);
 const tap=i=>{if(b[i]||r||b.filter(Boolean).length%2)return;const n=[...b];n[i]='X';setB(n)};
 return <div>
  <div className="bar"><b>You {tally.X}</b><span>Draws {tally.draw}</span><span>CPU {tally.O}</span><span className="sp"/><button className="btn p" onClick={()=>setB(Array(9).fill(''))}>New round</button></div>
  <div className="board" style={{gridTemplateColumns:'repeat(3,1fr)',maxWidth:340}}>
   {b.map((v,i)=><button key={i} className="cell" onClick={()=>tap(i)} style={{fontSize:'clamp(30px,10vw,52px)',color:v==='X'?'var(--accent)':'var(--accent2)'}}>{v}</button>)}
  </div>
  <p style={{textAlign:'center',fontWeight:700}}>{r==='X'?'🎉 You win!':r==='O'?'🤖 CPU wins':r==='draw'?'🤝 Draw':'You are X — your move'}</p>
 </div>;
}
