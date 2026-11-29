import {pad} from '../utils';
const fmt=s=>`${Math.floor(s/60)}:${pad(Math.floor(s%60))}`;
export default function MusicControls({music,mini}){
 const c=music.cur,pct=music.dur?music.t/music.dur*100:0;
 return <>
  <div className="mname" style={{textAlign:'center',fontWeight:700,marginBottom:8}}>{c?`${c.title} — ${c.channel}`:'Nothing playing — search a song on the Music page'}</div>
  <div className="prog" style={{margin:'6px auto 6px'}} onClick={mini?undefined:e=>{const r=e.currentTarget.getBoundingClientRect();music.seek((e.clientX-r.left)/r.width)}}><i style={{width:pct+'%'}}/></div>
  {!mini&&<div className="meta" style={{display:'flex',justifyContent:'space-between',maxWidth:520,margin:'0 auto 10px'}}><span>{fmt(music.t)}</span><span>{fmt(music.dur)}</span></div>}
  <div className="ctrl">
   {!mini&&<><button className="btn" onClick={music.shuffle}>🔀</button><button className="btn" onClick={()=>music.step(-1)}>⏮</button></>}
   <button className="btn p" onClick={music.toggle}>{music.playing?'⏸':'▶'}</button>
   {!mini&&<><button className="btn" onClick={()=>music.step(1)}>⏭</button><button className="btn" onClick={music.restart}>🔁</button></>}
  </div>
 </>;
}
