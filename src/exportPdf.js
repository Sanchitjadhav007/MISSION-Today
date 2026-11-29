import {jsPDF} from 'jspdf';
import {Capacitor} from '@capacitor/core';
import {Directory, Filesystem} from '@capacitor/filesystem';

export default async function exportPdf(task){
 const doc=new jsPDF({unit:'mm',format:'a4'});
 const pageWidth=doc.internal.pageSize.getWidth();
 const pageHeight=doc.internal.pageSize.getHeight();
 const margin=18;
 const contentWidth=pageWidth-margin*2;
 let y=margin;

 doc.setFont('helvetica','bold');
 doc.setFontSize(20);
 const titleLines=doc.splitTextToSize(task.title,contentWidth);
 doc.text(titleLines,margin,y);
 y+=titleLines.length*9+3;

 doc.setFont('helvetica','normal');
 doc.setFontSize(10);
 doc.text(`Date: ${task.date}`,margin,y);
 y+=10;

 doc.setFont('helvetica','bold');
 doc.setFontSize(14);
 doc.text('Notes',margin,y);
 y+=8;

 doc.setFont('helvetica','normal');
 doc.setFontSize(11);
 const noteLines=doc.splitTextToSize(task.notes||'—',contentWidth);
 const lineHeight=6;
 for(const line of noteLines){
  if(y+lineHeight>pageHeight-margin){doc.addPage();y=margin}
  doc.text(line,margin,y);
  y+=lineHeight;
 }
 y+=6;

 doc.setFont('helvetica','bold');
 doc.setFontSize(14);
 if(y+8>pageHeight-margin){doc.addPage();y=margin}
 doc.text('Diagram',margin,y);
 y+=8;

 const diagram=task.draw||'data:image/png;base64,';
 const image=doc.getImageProperties(diagram);
 const imageRatio=image.width/image.height;
 const maxImageHeight=pageHeight-margin*2-8;
 let imageWidth=contentWidth;
 let imageHeight=imageWidth/imageRatio;
 if(imageHeight>maxImageHeight){imageHeight=maxImageHeight;imageWidth=imageHeight*imageRatio}
 if(y+imageHeight>pageHeight-margin){doc.addPage();y=margin}
 doc.setFillColor(255,255,255);
 doc.rect(margin,y,imageWidth,imageHeight,'F');
 doc.addImage(diagram,'PNG',margin,y,imageWidth,imageHeight,undefined,'FAST');

 const safeTitle=(task.title||'task').replace(/[<>:"\/\\|?*\u0000-\u001f]/g,'-').trim().replace(/\s+/g,'-').slice(0,100)||'task';
 const filename=`${safeTitle}.pdf`;

 if(Capacitor.getPlatform()==='android'){
  const dataUri=doc.output('datauristring');
  await Filesystem.writeFile({
   path:`TaskFlow/${safeTitle}-${Date.now()}.pdf`,
   data:dataUri.slice(dataUri.indexOf(',')+1),
   directory:Directory.Documents,
   recursive:true
  });
  return 'saved-to-device';
 }

 const blob=doc.output('blob');

 if(typeof window.showSaveFilePicker==='function'){
  try{
   const handle=await window.showSaveFilePicker({
    suggestedName:filename,
    types:[{description:'PDF document',accept:{'application/pdf':['.pdf']}}]
   });
   const writable=await handle.createWritable();
   await writable.write(blob);
   await writable.close();
   return 'saved';
  }catch(error){
   if(error?.name==='AbortError')return 'cancelled';
   console.error('Save dialog failed; trying another PDF delivery option',error);
  }
 }

 if(typeof File==='function'&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'){
  try{
   const file=new File([blob],filename,{type:'application/pdf'});
   if(navigator.canShare({files:[file]})){
    await navigator.share({files:[file],title:task.title,text:`${task.title} task PDF`});
    return 'shared';
   }
  }catch(error){
   if(error?.name==='AbortError')return 'cancelled';
   console.error('Native sharing failed; downloading the PDF instead',error);
  }
 }

 const url=URL.createObjectURL(blob);
 const link=document.createElement('a');
 link.href=url;
 link.download=filename;
 link.style.display='none';
 document.body.appendChild(link);
 link.click();
 link.remove();
 window.setTimeout(()=>URL.revokeObjectURL(url),60_000);
 return 'download-started';
}
