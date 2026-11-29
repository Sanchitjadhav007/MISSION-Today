import {useState,useEffect} from 'react';
const E=['🍎','🚀','🎸','🌸','🐱','⚡','🍕','🎲'];
const deal=()=>[...E,...E].sort(()=>Math.random()-.5);
export default function Memory(){
 const [cards,setCards]=useState(deal),[open,setOpen]=useState([]),[done,setDone]=useState([]),[moves,setMoves]=useState(0);
 useEffect(()=>{if(open.length!==2)return;setMoves(m=>m+1);const[a,b]=open;
  if(cards[a]===cards[b]){setDone(d=>[...d,a,b]);setOpen([])}else{const t=setTimeout(()=>setOpen([]),700);return()=>clearTimeout(t)}},[open]);
 const flip=i=>{if(open.length>=2||open.includes(i)||done.includes(i))return;setOpen(o=>[...o,i])};
 const reset=()=>{setCards(deal());setOpen([]);setDone([]);setMoves(0)};
 return <div>
  <div className="bar"><b>Moves {moves}</b><span className="meta" style={{margin:0}}>Pairs {done.length/2}/8</span><span className="sp"/><button className="btn p" onClick={reset}>Shuffle</button></div>
  <div className="board" style={{gridTemplateColumns:'repeat(4,1fr)'}}>
   {cards.map((e,i)=>{const show=open.includes(i)||done.includes(i);
    return <button key={i} className="cell" onClick={()=>flip(i)} style={show?{background:done.includes(i)?'linear-gradient(135deg,var(--accent),var(--accent2))':'var(--glass)'}:{}}>{show?e:'❔'}</button>})}
  </div>
  {done.length===16&&<p style={{textAlign:'center',fontWeight:700}}>🎉 You won in {moves} moves!</p>}
 </div>;
}
