/* UX42 FIX03 fake only: signal whether production editor attached, without reading memo content. */
(function(){
'use strict';
let pending=false;
function show(){
 const modal=document.getElementById('modal');
 if(!modal)return;
 const sheet=modal.querySelector('.sheet');
 if(!sheet)return;
 let display=document.getElementById('ux42TestState');
 if(!display){
  display=document.createElement('p');
  display.id='ux42TestState';
  display.setAttribute('role','status');
  display.style.cssText='font-size:13px;font-weight:700;padding:10px;border-radius:8px;margin:0 0 12px;background:#e9f6ff;color:#174e63;';
  const tab=sheet.querySelector('#tabbody');
  if(tab)sheet.insertBefore(display,tab);
 }
 const node=modal.querySelector('#ux27Panel .ux27-latest');
 const field=node?.querySelector('textarea.ux42-inline-note');
 const value=field?'ready':node?'not-ready':'waiting';
 if(display.dataset.state===value)return;
 display.dataset.state=value;
 display.textContent=value==='ready'?'編集欄：準備完了（文章をタップしてください）':
  value==='not-ready'?'編集欄：未準備（文章をタップしてみてください）':'編集欄：確認中';
}
function schedule(){
 if(pending)return;pending=true;
 requestAnimationFrame(()=>{pending=false;show();});
}
new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',schedule,true);
})();
