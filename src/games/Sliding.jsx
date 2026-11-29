import {useState} from 'react';
const solved=n=>[...Array(n*n-1).keys()].map(i=>i+1).concat(0);
const nb=(i,n)=>{const r=Math.floor(i/n),c=i%n,o=[];if(r>0)o.push(i-n);if(r<n-1)o.push(i+n);if(c>0)o.push(i-1);if(c<n-1)o.push(i+1);return o};
const shuffle=n=>{const b=solved(n);let prev=-1;for(let k=0;k<n*n*30;k++){const z=b.indexOf(0),o=nb(z,n).filter(x=>x!==prev),m=o[Math.floor(Math.random()*o.length)];prev=z;[b[z],b[m]]=[b[m],b[z]]}return b};
export default function Sliding(){
 const [n,setN]=useState(3),[b,setB]=useState(()=>shuffle(3)),[moves,setMoves]=useState(0);
 const reset=s=>{setN(s);setB(shuffle(s));setMoves(0)};
 const tap=i=>{const z=b.indexOf(0);if(!nb(z,n).includes(i))return;const c=[...b];[c[z],c[i]]=[c[i],c[z]];setB(c);setMoves(m=>m+1)};
 const won=b.every((v,i)=>v===solved(n)[i]);
 return <div>
  <div className="bar"><b>Moves {moves}</b><span className="sp"/>
   <button className="btn" onClick={()=>reset(n===3?4:3)}>{n}×{n} → {n===3?4:3}×{n===3?4:3}</button><button className="btn p" onClick={()=>reset(n)}>Shuffle</button></div>
  <div className="board" style={{gridTemplateColumns:`repeat(${n},1fr)`}}>
   {b.map((v,i)=><button key={i} className="cell" onClick={()=>tap(i)} style={v?{background:'linear-gradient(135deg,var(--accent),var(--accent2))',color:'var(--on)'}:{opacity:.15}}>{v||''}</button>)}
  </div>
  <p style={{textAlign:'center',fontWeight:700}}>{won?`🎉 Solved in ${moves} moves!`:'Slide tiles into order 1, 2, 3…'}</p>
 </div>;
}
