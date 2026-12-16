/* UX51: Basic tab only. Preserve memo, speech and patient-document handlers. */
(function(){
 'use strict';
 if(window.__UX51_DOCS_VISIBILITY__)return;
 window.__UX51_DOCS_VISIBILITY__=true;
 const foldSelector='#modal #tabbody.ux33-layout-ready #ux33RoundColumn > details.ux33-docs-fold';
 function setup(){
  const fold=document.querySelector(foldSelector);
  if(!fold)return;
  const column=fold.parentElement;
  column.classList.toggle('ux51-docs-closed',!fold.open);
  const status=column.querySelector('#ux27Status');
  // Suppress only the initial boilerplate, not unavailable/recording/save/error messages.
  if(status&&!status.hasAttribute('data-kind')&&status.textContent.trim().startsWith('丸枠マイクは1回タップで開始・再タップで停止。')){
   status.classList.add('ux51-static-status');
  }
 }
 function reveal(fold,column){
  if(!fold.isConnected||!fold.open||column!==fold.parentElement)return;
  const root=column.closest('#tabbody');
  const scrollable=el=>el&&el.clientHeight>0&&el.scrollHeight>el.clientHeight+1&&/auto|scroll/.test(getComputedStyle(el).overflowY);
  const scroller=scrollable(column)?column:scrollable(root)?root:null;
  if(!scroller)return;
  const view=scroller.getBoundingClientRect(),section=fold.getBoundingClientRect();
  const top=view.top+scroller.clientTop+5,bottom=view.top+scroller.clientTop+scroller.clientHeight-5;
  const available=bottom-top;
  let delta=0;
  if(section.height>available||section.top<top)delta=section.top-top;
  else if(section.bottom>bottom)delta=section.bottom-bottom;
  if(Math.abs(delta)>1){
   const max=Math.max(0,scroller.scrollHeight-scroller.clientHeight);
   scroller.scrollTop=Math.min(max,Math.max(0,scroller.scrollTop+delta));
  }
 }
 document.addEventListener('toggle',event=>{
  const fold=event.target;
  if(!fold?.matches?.(foldSelector))return;
  const column=fold.parentElement;
  column.classList.toggle('ux51-docs-closed',!fold.open);
  if(!fold.open){column.scrollTop=0;return;}
  // Run after layout; native <details> behavior and all existing child controls remain intact.
  requestAnimationFrame(()=>requestAnimationFrame(()=>reveal(fold,column)));
 },true);
 const prior=window.renderBasicDashboard;
 if(typeof prior==='function'){
  window.renderBasicDashboard=function(...args){
   const result=prior.apply(this,args);
   try{setup()}catch(_){}
   return result;
  };
 }
 try{setup()}catch(_){}
})();
