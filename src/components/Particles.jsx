import {useMemo} from 'react';
const CL={cosy:['#ffc2d4'],focus:['#ffffff'],rage:['#ffb03b','#ff6a00']};
export default function Particles({mood}){
 const items=useMemo(()=>Array.from({length:24},(_,i)=>({l:Math.random()*100,s:4+Math.random()*6,d:8+Math.random()*10,dl:Math.random()*14,c:CL[mood][i%CL[mood].length]})),[mood]);
 return <div className={'pt '+mood}>{items.map((p,i)=><span key={i} style={{left:p.l+'%',width:p.s,height:p.s,background:p.c,animationDuration:p.d+'s',animationDelay:'-'+p.dl+'s'}}/>)}</div>;
}
