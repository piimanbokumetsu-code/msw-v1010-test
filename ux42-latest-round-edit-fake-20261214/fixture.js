/* UX42: all fictional. No storage, no network, no patient IDs. */
(function(){
'use strict';
const fakePatient={id:'FAKE-ROUND-42',data:{'ベッド番号':'架空201-1','氏名':'架空 花子'},notes:[{id:'FAKE-01',type:'回診メモ',at:new Date(Date.now()-3600000).toISOString(),text:'架空メモ：病棟での相談を確認。'}]};
let writeBusy=false,serial=1;
window.UX27Host=Object.freeze({
 getPatient:()=>fakePatient,activePatients:()=>[fakePatient],
 unlocked:()=>true,
 beginNote:()=>{if(writeBusy)return false;writeBusy=true;return true;},
 endNote:()=>{writeBusy=false;},
 flushPatient:async()=>true,
 save:async()=>true,
 uid:()=> 'FAKE-'+(++serial)
});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clock=s=>new Date(s).toLocaleString('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
function render(message=''){
 const note=fakePatient.notes.slice().sort((a,b)=>String(b.at).localeCompare(String(a.at)))[0];
 const content=note?'<time>'+esc(clock(note.at))+'</time><div>'+esc(note.text)+'</div>':'<p>まだ記録はありません。</p>';
 const panel=document.getElementById('ux27Panel');
 panel.innerHTML='<h3>📝 回診メモ（架空）</h3>'+
 '<div class="ux27-latest"><strong>最新の記録</strong>'+content+'</div>'+
 '<label for="ux27Text">新しい回診メモ</label>'+
 '<textarea id="ux27Text" rows="3" maxlength="1500" placeholder="架空のメモを入力"></textarea>'+
 '<div class="ux27-controls"><button type="button" class="btn secondary" disabled>音声入力（模擬のため無効）</button><button id="ux27Save" type="button" class="btn">記録を追加</button></div>'+
 '<p id="ux27Status" aria-live="polite">'+esc(message||'ここは架空患者専用の画面です。保存・通信はしません。')+'</p>';
 document.getElementById('ux27Save').onclick=()=>{
  const text=document.getElementById('ux27Text').value.trim();
  if(!text){document.getElementById('ux27Status').textContent='先に架空の文章を入力してください。';return;}
  fakePatient.notes.push({id:'FAKE-'+(++serial),type:'回診メモ',at:new Date().toISOString(),text});
  render('最新の記録に追加しました（画面内だけ・保存なし）。「修正」を試してね。');
 };
}
render();
})();