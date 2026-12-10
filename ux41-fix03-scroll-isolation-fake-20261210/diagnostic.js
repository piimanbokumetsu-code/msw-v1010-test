/* UX41-FIX03: fictional UI layout test. No persistence, network, SW or patient logic. */
(function(){
 'use strict';
 const $=s=>document.querySelector(s);
 const root=$('#tabbody'), info=$('.basic-information'),row=$('#ux41TargetRow');
 const doctor=$('#ux41Doctor'),diagnosis=$('#ux41Diagnosis'),candidate=$('#modeCandidate'),current=$('#modeCurrent');
 const status=$('#patientSaveStatus'),metrics=$('#ux41Metrics'),event=$('#ux41Event'),label=$('#ux41ModeLabel');
 let autosaveTimer=0,raf=0,sample=0,manual=false,dialog=null;
 function monitor(type){
  if(raf)cancelAnimationFrame(raf);
  raf=requestAnimationFrame(()=>{
   raf=0;
   const r=row.getBoundingClientRect(),i=info.getBoundingClientRect(),v=window.visualViewport;
   metrics.textContent='行の高さ '+r.height.toFixed(1)+'px／位置 '+r.top.toFixed(1)+'px、基本欄 '+i.height.toFixed(0)+'px、内部スクロール '+info.scrollTop.toFixed(0)+'px、親スクロール '+root.scrollTop.toFixed(0)+'px、親overflow '+getComputedStyle(root).overflowY+'、画面倍率 '+(v?.scale||1).toFixed(2);
   event.textContent='直近：'+type+'／観察回数 '+(++sample);
  });
 }
 function showStatus(t,state){status.textContent=t+'（模擬）';status.dataset.state=state;monitor(t);}
 function simulateSave(){
  showStatus('未保存の変更あり','pending');clearTimeout(autosaveTimer);
  autosaveTimer=setTimeout(()=>{showStatus('保存中…','saving');
    autosaveTimer=setTimeout(()=>showStatus('保存済み','saved'),280);
  },650);
 }
 function chooseMode(fix){
  closeChooser();document.activeElement?.blur?.();
  document.body.classList.toggle('ux41-fix02',fix);
  candidate.setAttribute('aria-pressed',String(fix));current.setAttribute('aria-pressed',String(!fix));
  label.textContent=fix?'現在：② 親スクロール固定（両方16px）':'現在：① 本番と同じ動作（16px）';
  showStatus('保存済み','saved');
  monitor('表示切替（比較のため入力内容は保持）');
 }
 current.addEventListener('click',()=>chooseMode(false));
 candidate.addEventListener('click',()=>chooseMode(true));
 function closeChooser(){if(dialog){dialog.remove();dialog=null;}}
 function showChooser(){
  if(dialog)return;
  if(document.activeElement===doctor)doctor.blur();
  dialog=document.createElement('div');dialog.className='basic-candidate-screen';
  dialog.innerHTML='<div class="basic-candidate-shade"></div><section class="basic-candidate-dialog" role="dialog" aria-modal="true" aria-label="架空の主治医の候補"><div class="basic-candidate-head"><strong>主治医の候補（架空）</strong><button type="button" class="basic-candidate-close">✕ 閉じる</button></div><p class="basic-candidate-hint">これは架空テストのため、登録済みの候補は表示しません。</p><div class="basic-candidate-footer"><button type="button" class="basic-candidate-manual">自由入力する</button></div></section>';
  $('#modal').appendChild(dialog);
  dialog.querySelector('.basic-candidate-shade').onclick=closeChooser;
  dialog.querySelector('.basic-candidate-close').onclick=closeChooser;
  dialog.querySelector('.basic-candidate-manual').onclick=()=>{
   closeChooser();manual=true;doctor.focus();
   try{doctor.setSelectionRange(doctor.value.length,doctor.value.length)}catch(_){}
  };
 }
 doctor.addEventListener('pointerdown',e=>{
  if(manual)return;
  if(e.cancelable)e.preventDefault();
  showChooser();
 });
 doctor.addEventListener('click',()=>{if(!manual&&!dialog)showChooser();});
 doctor.addEventListener('focus',()=>{if(!manual&&!dialog)showChooser();monitor('主治医フォーカス');});
 doctor.addEventListener('blur',()=>{manual=false;monitor('主治医から移動');});
 $('#ux41DoctorOpen').onclick=showChooser;
 root.querySelectorAll('input:not([readonly]), textarea').forEach(el=>{
  el.addEventListener('input',e=>{if(!e.isComposing)simulateSave();monitor('文字入力');});
  el.addEventListener('compositionstart',()=>monitor('日本語変換開始'));
  el.addEventListener('compositionend',()=>{simulateSave();monitor('日本語変換確定');});
  if(el!==doctor){
   el.addEventListener('focus',()=>monitor('入力欄を選択'));
   el.addEventListener('blur',()=>monitor('別の欄へ移動'));
  }
 });
 window.addEventListener('resize',()=>monitor('ウィンドウサイズ変化'),{passive:true});
 root.addEventListener('scroll',()=>monitor('親スクロール'),{passive:true});
 info.addEventListener('scroll',()=>monitor('内部スクロール'),{passive:true});
 window.visualViewport?.addEventListener('scroll',()=>monitor('表示領域スクロール'),{passive:true});
 window.visualViewport?.addEventListener('resize',()=>monitor('キーボードによる画面サイズ変化'),{passive:true});
 // UX33 FIX07-style remarks height adjustment; mimic its real resize behavior.
 function adjustRemarks(){
  const care=root.querySelector('.basic-r5 textarea'),remarks=root.querySelector('.basic-r7 textarea');
  if(!care||!remarks||!info.isConnected)return;
  care.style.setProperty('height','36px','important');care.style.setProperty('min-height','36px','important');
  remarks.style.setProperty('min-height','70px','important');remarks.style.setProperty('height','70px','important');
  if(window.matchMedia('(max-width:690px)').matches){remarks.style.removeProperty('height');return;}
  const r=remarks.getBoundingClientRect(),view=info.getBoundingClientRect();
  if(view.height<180||r.height<20)return;
  const after=Math.max(0,info.scrollHeight-(r.bottom-view.top));
  const target=info.clientHeight-(r.top-view.top)-after-7;
  if(Number.isFinite(target))remarks.style.setProperty('height',Math.max(70,Math.min(360,Math.floor(target)))+'px','important');
 }
 adjustRemarks();
 window.addEventListener('resize',()=>requestAnimationFrame(adjustRemarks),{passive:true});
 monitor('初期表示');
})();