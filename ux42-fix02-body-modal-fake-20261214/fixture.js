/* UX42 FIX02 fake; intentionally append the patient modal to BODY (outside #app).
 * All records are fictional and only in JS memory. No network/data writes.
 */
(function(){
'use strict';
const fake={
 id:'FAKE-PATIENT-42',data:{'ベッド番号':'架空201-1','氏名':'架空 花子'},
 notes:[{id:'FAKE-NOTE-1',type:'回診メモ',at:new Date(Date.now()-3600000).toISOString(),text:'架空の回診メモです。退院について相談がありました。'}]
};
let saving=false,serial=1;
window.UX27Host=Object.freeze({
 getPatient:()=>fake,
 activePatients:()=>[fake],
 unlocked:()=>true,
 beginNote:()=>{if(saving)return false;saving=true;return true;},
 endNote:()=>{saving=false;},
 flushPatient:async()=>true,
 save:async()=>true,
 uid:()=> 'FAKE-'+(++serial)
});
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const when=x=>new Date(x).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
function renderPanel(feedback){
 const latest=fake.notes.slice().sort((a,b)=>String(b.at).localeCompare(String(a.at)))[0];
 const panel=$('ux27Panel');if(!panel)return;
 panel.innerHTML='<h3>📝 回診メモ（架空）</h3>'+
  '<p class="ux27-help">本番同様、患者情報はメイン画面の外側に表示しています。</p>'+
  '<div class="ux27-latest"><strong>最新の記録</strong><time>'+esc(when(latest.at))+'</time><div>'+esc(latest.text)+'</div></div>'+
  '<label for="ux27Text">新しい回診メモ</label>'+
  '<textarea id="ux27Text" rows="3" maxlength="1500" placeholder="架空の文章を入力"></textarea>'+
  '<div class="ux27-controls"><button type="button" class="btn secondary" disabled>音声入力（この架空画面では無効）</button>'+
  '<button type="button" id="ux27Save" class="btn">記録を追加</button></div>'+
  '<p id="ux27Status" class="ux27-status" role="status">'+esc(feedback||'架空データ専用。実際の患者情報は入力しないでね。')+'</p>';
 $('ux27Save').onclick=()=>{
  const value=$('ux27Text').value.trim();
  if(!value){$('ux27Status').textContent='先に架空の文章を入力してね。';return;}
  fake.notes.push({id:'FAKE-'+(++serial),type:'回診メモ',at:new Date().toISOString(),text:value});
  // Mimic UX27: replace the entire memo panel after "記録を追加".
  const replacement=document.createElement('section');
  replacement.id='ux27Panel';replacement.className='ux27-panel';
  panel.replaceWith(replacement);
  renderPanel('架空の新しい記録を追加しました（画面上だけ）。');
 };
}
$('ux42OpenFake').onclick=()=>{
 $('modal')?.remove();
 // Critical parity: app.js production opens patient via document.body.insertAdjacentHTML.
 document.body.insertAdjacentHTML('beforeend',
  '<div class="modal" id="modal"><div class="sheet"><div class="sheethead">'+
   '<button class="btn secondary" id="ux42Close">← 患者一覧に戻る</button>'+
   '<strong>架空201-1　架空 花子</strong></div>'+
   '<div id="tabbody" class="basic-fixed-body"><div class="basic-information">'+
    '<section id="ux27Panel" class="ux27-panel"></section>'+
   '</div></div></div></div>');
 $('ux42Close').onclick=()=>{$('modal')?.remove();};
 renderPanel();
};
})();