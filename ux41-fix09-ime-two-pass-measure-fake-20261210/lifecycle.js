/* UX41-FIX09: no actual persistence, crypto, IndexedDB, network, SW or actual patient records. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const root=$('#tabbody'),info=$('.basic-information'),row=$('#ux41TargetRow');
const doctor=$('#ux41Doctor'),diagnosis=$('#ux41Diagnosis'),status=$('#patientSaveStatus');
const metrics=$('#ux41Metrics'),events=$('#ux41Event'),label=$('#ux41ModeLabel');
const btnA=$('#modeCurrent'),btnB=$('#modeCandidate');
const fieldValues=new Map();let rev=0,savedRev=0,ime=false,timer=null,busy=null,frame=0,eventsCount=0,manual=false,dialog=null,enabled=true;
const log=[];
function snapshot(kind){
  if(frame)cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
    frame=0;
    const r=row.getBoundingClientRect(),parent=root.getBoundingClientRect(),pane=info.getBoundingClientRect(),visual=visualViewport;
    const item={kind,top:r.top,height:r.height,parentTop:parent.top,paneTop:pane.top,parentScroll:root.scrollTop,paneScroll:info.scrollTop,overflow:getComputedStyle(root).overflowY,scale:visual?.scale||1};
    log.push(item);if(log.length>150)log.shift();
    const recent=log.slice(-40);const tops=recent.map(x=>x.top);
    const drift=Math.max(...tops)-Math.min(...tops);
    metrics.textContent='行位置 '+r.top.toFixed(1)+'px／高さ '+r.height.toFixed(1)+'px／最近の位置差 '+drift.toFixed(1)+'px／病名文字 '+getComputedStyle(diagnosis).fontSize+'／病名入力高さ '+diagnosis.getBoundingClientRect().height.toFixed(1)+'px／親スクロール '+root.scrollTop.toFixed(0)+'／内部スクロール '+info.scrollTop.toFixed(0)+'／親overflow '+item.overflow+'／画面倍率 '+item.scale.toFixed(2);
    events.textContent='直近：'+kind+'／観察 '+(++eventsCount)+'回（値・入力文字は記録しません）';
  });
}
function indicator(text,state){if(!enabled)return;status.textContent=text+'（保存なしの模擬）';status.dataset.state=state;snapshot('保存表示：'+state);}
function capture(){
 let changed=false;
 for(const el of root.querySelectorAll('[data-field]')){
  const name=el.dataset.field;
  if(name==='フリガナ' || el.readOnly)continue;
  const val=el.value;
  if(fieldValues.get(name)!==val){fieldValues.set(name,val);changed=true;}
 }
 if(changed){rev++;indicator('未保存の変更あり','pending');}
 return changed;
}
function flush(){
 clearTimeout(timer);timer=null;
 if(ime||!enabled)return;
 capture();
 if(rev<=savedRev){indicator('保存済み','saved');return;}
 const target=rev;indicator('保存中…','saving');
 busy=Promise.resolve().then(()=>new Promise(resolve=>setTimeout(resolve,120))).then(()=>{
  savedRev=Math.max(savedRev,target);
  if(savedRev>=rev)indicator('保存済み','saved');
  else schedule();
 });
}
function schedule(){
 clearTimeout(timer);
 timer=setTimeout(flush,650);
}
function onEdit(e){
 if(!e.target?.matches?.('[data-field]')||e.isComposing||ime)return;
 snapshot('文字の変更');
 if(enabled&&capture())schedule();
}
root.addEventListener('compositionstart',()=>{ime=true;snapshot('日本語変換開始');});
root.addEventListener('compositionend',e=>{ime=false;snapshot('日本語変換確定');onEdit(e);});
root.addEventListener('input',onEdit);
root.addEventListener('change',onEdit);
root.addEventListener('focusout',()=>{snapshot('入力欄から移動');if(enabled&&!ime&&rev>savedRev)flush();});
root.addEventListener('focusin',()=>snapshot('入力欄へフォーカス'));
function choose(active){
 closeChooser();document.activeElement?.blur?.();
 // Keep autosave simulation identical in both modes. Only diagnosis font size changes; overflow rules stay identical.
 document.body.classList.toggle('ux41-diagnosis-13',!active);
 enabled=true;
 clearTimeout(timer);timer=null;
 btnA.setAttribute('aria-pressed',String(active));
 btnB.setAttribute('aria-pressed',String(!active));
 label.textContent=active?'現在：① 病名16px（現行）':'現在：② 病名13px（候補、iPadの自動拡大に注意）';
 status.textContent='保存済み（保存なしの模擬）';status.dataset.state='saved';
 snapshot('比較モード変更');
}
btnA?.addEventListener('click',()=>choose(true));btnB?.addEventListener('click',()=>choose(false));
function closeChooser(){dialog?.remove();dialog=null;}
function showChooser(){
 if(dialog)return;
 if(document.activeElement===doctor)doctor.blur();
 dialog=document.createElement('div');dialog.className='basic-candidate-screen';
 dialog.innerHTML='<div class="basic-candidate-shade"></div><section class="basic-candidate-dialog" role="dialog" aria-modal="true" aria-label="架空の主治医候補"><div class="basic-candidate-head"><strong>主治医の候補（架空）</strong><button type="button" class="basic-candidate-close">✕ 閉じる</button></div><p class="basic-candidate-hint">候補リストは空（架空検証のみ）</p><div class="basic-candidate-footer"><button type="button" class="basic-candidate-manual">自由入力する</button></div></section>';
 $('#modal').appendChild(dialog);
 dialog.querySelector('.basic-candidate-shade').onclick=closeChooser;
 dialog.querySelector('.basic-candidate-close').onclick=closeChooser;
 dialog.querySelector('.basic-candidate-manual').onclick=()=>{closeChooser();manual=true;doctor.focus();try{doctor.setSelectionRange(doctor.value.length,doctor.value.length)}catch(_){}};
}
doctor.addEventListener('pointerdown',e=>{if(manual)return;if(e.cancelable)e.preventDefault();showChooser();});
doctor.addEventListener('click',()=>{if(!manual&&!dialog)showChooser();});
doctor.addEventListener('focus',()=>{if(!manual&&!dialog)showChooser();snapshot('主治医フォーカス');});
doctor.addEventListener('blur',()=>{manual=false;snapshot('主治医終了');});
$('#ux41DoctorOpen').onclick=showChooser;
function adjustRemarks(){
 const care=root.querySelector('.basic-r5 textarea'),remarks=root.querySelector('.basic-r7 textarea');
 if(!care||!remarks)return;
 care.style.setProperty('height','36px','important');care.style.setProperty('min-height','36px','important');
 remarks.style.setProperty('min-height','70px','important');remarks.style.setProperty('height','70px','important');
 if(matchMedia('(max-width:690px)').matches){remarks.style.removeProperty('height');return;}
 const rect=remarks.getBoundingClientRect(),view=info.getBoundingClientRect();
 if(view.height<180||rect.height<20)return;
 const after=Math.max(0,info.scrollHeight-(rect.bottom-view.top));
 const target=info.clientHeight-(rect.top-view.top)-after-7;
 if(Number.isFinite(target))remarks.style.setProperty('height',Math.max(70,Math.min(360,Math.floor(target)))+'px','important');
 snapshot('表示高さを調整');
}
root.querySelectorAll('[data-field]').forEach(el=>fieldValues.set(el.dataset.field,el.value));
window.addEventListener('resize',()=>{requestAnimationFrame(adjustRemarks);snapshot('画面resize');},{passive:true});
window.visualViewport?.addEventListener('resize',()=>snapshot('キーボード表示変化'),{passive:true});
window.visualViewport?.addEventListener('scroll',()=>snapshot('キーボード表示スクロール'),{passive:true});
root.addEventListener('scroll',()=>snapshot('親スクロール'),{passive:true});
info.addEventListener('scroll',()=>snapshot('内部スクロール'),{passive:true});
adjustRemarks();snapshot('初期表示');
})();