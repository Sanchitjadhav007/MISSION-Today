import {useEffect,useRef,useState} from 'react';
let apiP;
const loadApi=()=>apiP||(apiP=new Promise(res=>{
 if(window.YT?.Player)return res();
 const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);
 const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res()};
}));
// Keeps one YouTube player alive for the whole app so music continues across pages.
export default function useYouTube(host){
 const pl=useRef(null),q=useRef({list:[],i:0});
 const [st,setSt]=useState({list:[],i:0,playing:false,t:0,dur:0});
 const load=(list,i)=>{q.current={list,i};setSt(s=>({...s,list,i,t:0,dur:0}));pl.current?.loadVideoById?.(list[i].id)};
 const step=d=>{const {list,i}=q.current;if(list.length)load(list,(i+d+list.length)%list.length)};
 useEffect(()=>{
  let dead=false;
  loadApi().then(()=>{
   if(dead||!host.current)return;
   const d=document.createElement('div');host.current.appendChild(d);
   pl.current=new window.YT.Player(d,{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0},events:{
    onStateChange:e=>{const S=window.YT.PlayerState;if(e.data===S.ENDED)step(1);setSt(s=>({...s,playing:e.data===S.PLAYING||e.data===S.BUFFERING}))}}});
  });
  const id=setInterval(()=>{const p=pl.current;if(p?.getPlayerState?.()===1)setSt(s=>({...s,t:p.getCurrentTime()||0,dur:p.getDuration()||0}))},500);
  return()=>{dead=true;clearInterval(id);pl.current?.destroy?.()};
 },[]);
 return {...st,cur:st.list[st.i],play:load,step,
  toggle:()=>{const p=pl.current;if(!p?.getPlayerState)return;p.getPlayerState()===1?p.pauseVideo():p.playVideo()},
  shuffle:()=>{const {list}=q.current;if(list.length)load(list,Math.floor(Math.random()*list.length))},
  restart:()=>pl.current?.seekTo?.(0,true),
  seek:f=>pl.current?.seekTo?.(f*st.dur,true)};
}
