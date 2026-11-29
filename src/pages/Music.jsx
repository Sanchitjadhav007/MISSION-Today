import {useState} from 'react';import MusicControls from '../components/MusicControls';
const ENV=import.meta.env.VITE_YOUTUBE_API_KEY;
const dec=s=>{const t=document.createElement('textarea');t.innerHTML=s;return t.value};
const getKey=()=>{if(ENV&&ENV!=='YOUR_API_KEY_HERE')return ENV;try{return localStorage.getItem('yt_key')||''}catch{return ''}};
export default function Music({music,hostRef}){
 const [key,setKey]=useState(getKey),[kin,setKin]=useState('');
 const [q,setQ]=useState(''),[res,setRes]=useState([]),[busy,setBusy]=useState(false),[err,setErr]=useState('');
 const saveKey=()=>{try{localStorage.setItem('yt_key',kin.trim())}catch{}setKey(kin.trim())};
 const search=async()=>{
  if(!q.trim()||!key)return;setBusy(true);setErr('');
  try{
   const u=`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&videoEmbeddable=true&maxResults=12&q=${encodeURIComponent(q)}&key=${key}`;
   const j=await (await fetch(u)).json();if(j.error)throw new Error(j.error.message);
   setRes(j.items.map(x=>({id:x.id.videoId,title:dec(x.snippet.title),channel:dec(x.snippet.channelTitle),thumb:x.snippet.thumbnails.medium.url})));
  }catch(e){setErr(e.message)}
  setBusy(false)};
 return <div className="mpage">
  <h2 className="full">🎵 Music</h2>
  {!key&&<div className="card full"><b>Add your YouTube Data API v3 key</b>
   <div className="meta">Or put it in <code>.env</code> as VITE_YOUTUBE_API_KEY and restart.</div>
   <div className="bar"><input type="text" placeholder="AIza…" value={kin} onChange={e=>setKin(e.target.value)} style={{flex:1}}/><button className="btn p" onClick={saveKey}>Save key</button></div></div>}
  <div className="bar full"><input type="text" placeholder="🔍 Search songs, artists…" value={q} style={{flex:1}} disabled={!key}
   onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==='Enter'&&search()}/>
   <button className="btn p" onClick={search} disabled={!key||busy}>{busy?'…':'Search'}</button></div>
  {err&&<div className="err full" style={{marginBottom:12}}>⚠ {err}</div>}
  <div className="card">
   <div className="ytframe"><div ref={hostRef}/></div>
   <MusicControls music={music}/>
  </div>
  <div className="card">{res.length?res.map(r=><div key={r.id} className="yres" onClick={()=>music.play(res,res.indexOf(r))}>
    <img src={r.thumb} alt=""/><div><b>{r.title}</b><div className="meta" style={{margin:0}}>{r.channel}</div></div></div>)
   :<div className="empty">{key?'Search to see results':'Add your API key to start'}</div>}</div>
 </div>;
}
