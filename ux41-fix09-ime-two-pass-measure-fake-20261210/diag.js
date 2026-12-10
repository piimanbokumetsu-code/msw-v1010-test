/* UX41-FIX09: patient-free visual layout instrument. No values, persistence or network. */
(function(){
'use strict';
const root=document.getElementById('tabbody'),info=document.querySelector('.basic-information');
const row=document.querySelector('#ux41TargetRow'),after=document.querySelector('.basic-r2'),care=document.querySelector('.basic-r5'),diagnosis=document.getElementById('ux41Diagnosis');
const summary=document.getElementById('diagSummary'),log=document.getElementById('diagLog'),reset=document.getElementById('diagReset');
if(!root||!row||!after||!care||!diagnosis||!summary||!log||!reset)return;
let base=null,last=null,count=0;
const rnd=n=>Number.isFinite(n)?n.toFixed(1):'-';
function sample(name){
 const r=row.getBoundingClientRect(),a=after.getBoundingClientRect(),c=care.getBoundingClientRect(),inp=diagnosis.getBoundingClientRect();
 const vv=window.visualViewport;
 return {name,h:r.height,top:r.top,bottom:r.bottom,after:a.top,care:c.top,inp:inp.height,parent:root.scrollTop,inner:info.scrollTop,overflow:getComputedStyle(root).overflowY,scale:vv?vv.scale:1};
}
function draw(name){
 const s=sample(name);if(!base)base=s;
 count++;const d=s.after-base.after, dh=s.h-base.h,db=(s.after-s.bottom)-(base.after-base.bottom);
 summary.textContent='下の行位置差 '+rnd(d)+'px／主治医・病名の行の高さ差 '+rnd(dh)+'px／行間の変化 '+rnd(db)+'px／画面倍率 '+rnd(s.scale);
 const entry=document.createElement('div');
 entry.textContent=count+' '+name+'：下の行Δ'+rnd(d)+'／行の高さΔ'+rnd(dh)+'／行間Δ'+rnd(db)+'／病名欄の高さ'+rnd(s.inp)+'／親scroll '+rnd(s.parent)+'／内部scroll '+rnd(s.inner)+'／overflow '+s.overflow;
 log.prepend(entry);while(log.children.length>24)log.lastChild.remove();last=s;
}
function stamp(name){
 draw(name+' 即時');
 requestAnimationFrame(()=>draw(name+' 次描画'));
 setTimeout(()=>draw(name+' 150ms後'),150);
 if(name.includes('確定')||name.includes('入力'))setTimeout(()=>draw(name+' 750ms後'),750);
}
function evtName(e){
 if(e.type==='input')return e.isComposing?'変換中入力':'1文字入力';
 if(e.type==='compositionend')return '漢字変換確定';
 if(e.type==='compositionstart')return '変換開始';
 if(e.type==='focusin')return '病名フォーカス';
 if(e.type==='focusout')return '病名から移動';
 return '変更確定';
}
for(const type of ['focusin','focusout','compositionstart','compositionend','input','change']){
 diagnosis.addEventListener(type,e=>stamp(evtName(e)),true);
}
info.addEventListener('scroll',()=>draw('内部スクロール'),{passive:true});
root.addEventListener('scroll',()=>draw('親スクロール'),{passive:true});
window.visualViewport?.addEventListener('resize',()=>stamp('キーボード位置変化'),{passive:true});
window.addEventListener('resize',()=>stamp('画面サイズ変化'),{passive:true});
reset.addEventListener('click',()=>{base=null;last=null;count=0;log.replaceChildren();draw('再計測開始');});
draw('最初の位置');
})();
