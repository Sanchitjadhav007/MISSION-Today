import {useState,useEffect,useRef} from 'react';
import SevenSegment from '../components/SevenSegment';import MusicControls from '../components/MusicControls';
export default function TaskPage({task,update,music,onBack,onExport,exportReady,exportError}){
 const [mins,setMins]=useState(Math.round(task.timer/60)||25),[left,setLeft]=useState(task.timer),[run,setRun]=useState(false),[setMin,setSetMin]=useState(null);
 const [notes,setNotes]=useState(task.notes),[col,setCol]=useState('#f08a5d'),[size,setSize]=useState(3),[er,setEr]=useState(false),[ok,setOk]=useState(''),[exporting,setExporting]=useState(false);
 const cv=useRef(null),dr=useRef(false),moved=useRef(false),drawHistory=useRef([]),drawIndex=useRef(-1);
 const loadingImage=useRef(null);
 const [diagramStatus,setDiagramStatus]=useState(task.draw?'loading':'ready');
 const [drawHistoryState,setDrawHistoryState]=useState({index:0,length:1});
 useEffect(()=>{if(!run)return;const id=setInterval(()=>setLeft(l=>{if(l<=1){setRun(false);return 0}return l-1}),1000);return()=>clearInterval(id)},[run]);
 useEffect(()=>{const canvas=cv.current,ctx=canvas.getContext('2d');let active=true;const saveInitial=()=>{drawHistory.current=[ctx.getImageData(0,0,canvas.width,canvas.height)];drawIndex.current=0;setDrawHistoryState({index:0,length:1})};if(task.draw){const im=new Image();loadingImage.current=im;im.onload=()=>{if(!active)return;ctx.drawImage(im,0,0);saveInitial();setDiagramStatus('ready')};im.onerror=()=>{if(active)setDiagramStatus('error')};im.src=task.draw}else saveInitial();return()=>{active=false;if(loadingImage.current){loadingImage.current.onload=null;loadingImage.current.onerror=null;loadingImage.current=null}}},[]);
 const recordDrawing=()=>{const c=cv.current,h=drawHistory.current.slice(0,drawIndex.current+1);h.push(c.getContext('2d').getImageData(0,0,c.width,c.height));if(h.length>20)h.shift();drawHistory.current=h;drawIndex.current=h.length-1;setDrawHistoryState({index:drawIndex.current,length:h.length})};
 const restoreDrawing=index=>{const state=drawHistory.current[index];if(!state)return;cv.current.getContext('2d').putImageData(state,0,0);drawIndex.current=index;setDrawHistoryState({index,length:drawHistory.current.length})};
 const undo=()=>{if(drawIndex.current>0)restoreDrawing(drawIndex.current-1)};
 const redo=()=>{if(drawIndex.current<drawHistory.current.length-1)restoreDrawing(drawIndex.current+1)};
 const start=()=>{if(!run){if(setMin!==mins||left<=0){setLeft(mins*60);setSetMin(mins)}setRun(true);if(task.status!=='doing')update(task.id,{status:'doing'})}};
 const reset=()=>{setRun(false);setLeft(mins*60);setSetMin(mins)};
 const pt=e=>{const r=cv.current.getBoundingClientRect();return[(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*450/r.height]};
 const down=e=>{dr.current=true;moved.current=false;cv.current.setPointerCapture(e.pointerId);const x=cv.current.getContext('2d');x.beginPath();x.moveTo(...pt(e))};
 const move=e=>{if(!dr.current)return;const x=cv.current.getContext('2d');x.lineCap=x.lineJoin='round';x.globalCompositeOperation=er?'destination-out':'source-over';x.strokeStyle=col;x.lineWidth=er?size*4:size;x.lineTo(...pt(e));x.stroke();moved.current=true};
 const finishDrawing=()=>{if(dr.current&&moved.current)recordDrawing();dr.current=false;moved.current=false};
 const clearDrawing=()=>{if(loadingImage.current){loadingImage.current.onload=null;loadingImage.current.onerror=null;loadingImage.current=null}cv.current.getContext('2d').clearRect(0,0,900,450);setDiagramStatus('ready');recordDrawing()};
 const snapshot=()=>({notes,draw:diagramStatus==='ready'?cv.current.toDataURL('image/png'):task.draw||'',timer:left});
 const exportTaskPdf=async()=>{if(!onExport){setOk(exportError?'PDF export could not be loaded. Reload the page to try again.':'PDF export is still loading. Please try again shortly.');return}if(diagramStatus!=='ready'){setOk(diagramStatus==='loading'?'Please wait for the diagram to finish loading before exporting.':'The saved diagram could not be loaded. Clear it before exporting.');return}const s=snapshot();update(task.id,s);setExporting(true);setOk('Preparing PDF…');try{const result=await onExport({title:task.title,date:task.date,...s});setOk(result==='saved-to-device'?'PDF saved to this device in Documents/TaskFlow.':result==='saved'?'PDF saved to the selected location.':result==='shared'?'PDF shared.':result==='cancelled'?'Export cancelled. No PDF was saved.':'PDF download started. Check your browser downloads.')}catch(error){console.error('PDF export failed',error);setOk(`PDF export failed: ${error instanceof Error?error.message:String(error)}`)}finally{setExporting(false)}};
 const save=()=>{update(task.id,snapshot());setOk('✔ Saved — continue anytime')};
 return <>
  <button className="btn" id="bk" onClick={()=>{update(task.id,snapshot());onBack()}}>← Back</button>
  <h1 style={{margin:'12px 0 0'}}>{task.title}</h1><div className="meta">📅 {task.date}</div>
  <div className="card"><h3>⏱ Timer</h3>
   <div className="bar"><input type="number" min="1" max="999" value={mins} onChange={e=>setMins(+e.target.value||1)} style={{width:90}}/> min
    <button className="btn p" onClick={start}>Set / Start</button><button className="btn" onClick={()=>setRun(false)}>Pause</button><button className="btn" onClick={reset}>Reset</button></div>
   <SevenSegment seconds={left}/></div>
  <div className="card"><h3>🎵 Now playing</h3><MusicControls music={music} mini/><div className="meta" style={{textAlign:'center',marginTop:8}}>Change song from the Music page</div></div>
  <div className="card"><h3>📝 Notes</h3><textarea rows="6" placeholder="Type your notes here…" value={notes} onChange={e=>setNotes(e.target.value)}/></div>
  <div className="card"><h3>🎨 Diagram</h3>
   <div className="bar"><input type="color" value={col} onChange={e=>{setCol(e.target.value);setEr(false)}}/><input type="range" min="1" max="20" value={size} onChange={e=>setSize(+e.target.value)}/>
    <button className="btn" onClick={()=>setEr(!er)}>{er?'Eraser ✓':'Eraser'}</button>
    <button className="btn" aria-label="Undo diagram" title="Undo" onClick={undo} disabled={drawHistoryState.index<=0}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button>
    <button className="btn" aria-label="Redo diagram" title="Redo" onClick={redo} disabled={drawHistoryState.index>=drawHistoryState.length-1}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg></button>
    <button className="btn" onClick={clearDrawing}>Clear</button></div>
   <canvas ref={cv} width="900" height="450" onPointerDown={down} onPointerMove={move} onPointerUp={finishDrawing} onPointerCancel={finishDrawing}/></div>
  <div className="bar"><button className="btn p" onClick={save}>💾 Save</button>
   <button className="btn" onClick={exportTaskPdf} disabled={exporting||!exportReady}>{exporting?'Preparing PDF…':exportError?'Export unavailable':!exportReady?'Loading PDF…':'📄 Export to PDF'}</button><span id="ok">{ok}</span></div>
 </>;
}
