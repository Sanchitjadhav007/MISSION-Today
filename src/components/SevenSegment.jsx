import {pad} from '../utils';
const P={a:'8,4 32,4 28,9 12,9',b:'35,6 35,32 30,28 30,11',c:'35,38 35,64 30,59 30,42',d:'8,66 32,66 28,61 12,61',e:'5,38 5,64 10,59 10,42',f:'5,6 5,32 10,28 10,11',g:'8,35 12,31 28,31 32,35 28,39 12,39'};
const D=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
const Digit=({n})=><svg viewBox="0 0 40 70">{Object.keys(P).map(k=><polygon key={k} points={P[k]} fill="var(--seg)" opacity={D[n].includes(k)?1:.1}/>)}</svg>;
const Colon=()=><svg viewBox="0 0 12 70" style={{width:12}}><circle cx="6" cy="22" r="4" fill="var(--seg)"/><circle cx="6" cy="48" r="4" fill="var(--seg)"/></svg>;
export default function SevenSegment({seconds}){
 const d=[...pad(Math.floor(seconds/3600)),...pad(Math.floor(seconds%3600/60)),...pad(seconds%60)].map(Number);
 return <div className="seg"><Digit n={d[0]}/><Digit n={d[1]}/><Colon/><Digit n={d[2]}/><Digit n={d[3]}/><Colon/><Digit n={d[4]}/><Digit n={d[5]}/></div>;
}
