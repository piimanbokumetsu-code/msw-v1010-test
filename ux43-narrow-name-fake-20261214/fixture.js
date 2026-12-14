/* UX43 fictional-only list fixture: deliberately shuffled fake patients.
 * Mirrors UX27's dayGroups/dailyMarkup DOM structure; no IndexedDB/localStorage/fetch.
 * Reuses UX27Host.activePatients interface and officialBeds order without patient uploads.
 */
(function(){
'use strict';
const $=id=>document.getElementById(id);
function dayNow(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function at(h,m){const d=new Date();d.setHours(h,m,0,0);return d.toISOString()}
const fakePatients=[
 {id:'FAKE205',data:{'ベッド番号':'205-2','氏名':'架空 四郎','フリガナ':'カクウ シロウ'},notes:[{type:'回診メモ',at:at(10,40),text:'転院先の調整について、ご家族と相談した。'}]},
 {id:'FAKEICU',data:{'ベッド番号':'ICU1-3','氏名':'架空 五郎','フリガナ':'カクウ ゴロウ'},notes:[{type:'回診メモ',at:at(9,25),text:'ICUからの病棟移動について継続検討。'}]},
 {id:'FAKE203',data:{'ベッド番号':'203-7','氏名':'架空 三郎','フリガナ':'カクウ サブロウ'},notes:[{type:'回診メモ',at:at(11,12),text:'退院後の生活環境について説明した。'}]},
 {id:'FAKE201',data:{'ベッド番号':'201-2','氏名':'架空 花子','フリガナ':'カクウ ハナコ'},notes:[
  {type:'回診メモ',at:at(8,50),text:'ご家族から自宅復帰について希望があった。本人の意向も含めて確認を進める。'},
  {type:'回診メモ',at:at(11,5),text:'介護サービスの利用について継続相談。説明内容の細かなニュアンスも省略せず記録する。'}
 ]},
 {id:'FAKEOTHER',data:{'ベッド番号':'未配置','氏名':'架空 六郎','フリガナ':'カクウ ロクロウ'},notes:[{type:'回診メモ',at:at(12,30),text:'病室未配置の架空テスト用記録。'}]},
 {id:'FAKE202',data:{'ベッド番号':'202-1','氏名':'架空 太郎','フリガナ':'カクウ タロウ'},notes:[{type:'回診メモ',at:at(9,5),text:'住宅改修の相談について次回も確認する。'}]}
];
const today=dayNow();
window.UX27Host=Object.freeze({
 activePatients:()=>fakePatients,
 unlocked:()=>true
});
window.officialBeds=()=>['201-1','201-2','202-1','203-7','205-2','ICU1-3'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function clock(t){const d=new Date(t);return d.toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'});}
let selectedDay=today;
function dailyMarkup(){
 const groups=fakePatients.map(p=>({patient:p,notes:p.notes.filter(n=>dayNow()===selectedDay)})).filter(r=>r.notes.length);
 return '<section class="ux27-daily" id="ux27Daily">'+
 '<div class="ux27-daily-head"><h2>🗓 回診メモ一覧</h2><button type="button" id="ux27Back" class="btn secondary">← 患者一覧に戻る</button></div>'+
 '<div class="ux27-date"><label for="ux27Date">表示日付</label><input type="date" id="ux27Date" value="'+esc(selectedDay)+'"></div>'+
 '<div id="ux27Groups">'+(groups.length?'<p class="ux27-help">'+groups.length+'名／'+groups.reduce((n,r)=>n+r.notes.length,0)+'件の回診メモ（すべて架空）</p>'+
 groups.map(g=>'<section class="ux27-group"><button type="button" class="ux27-patient" data-ux27-id="'+esc(g.patient.id)+'">'+
 '<span>'+esc(g.patient.data['ベッド番号'])+'</span><strong>'+esc(g.patient.data['氏名'])+'</strong><span>基本情報へ ›</span></button>'+
 g.notes.map(n=>'<div class="ux27-entry"><time>'+clock(n.at)+'</time><div>'+esc(n.text)+'</div><button class="ux37-edit-note" type="button">✎ 編集</button></div>').join('')+'</section>').join(''):
 '<p class="ux27-empty">この日に入力された回診メモはありません。</p>')+
 '</div></section>';
}
function base(){
 const main=$('main');
 const instructions=main.querySelector('.test-instructions');
 main.innerHTML='<div class="hero"><h2>入院患者（架空）</h2><button type="button" class="btn" id="ux43OpenDaily">🗓 回診メモ一覧</button></div>'+
 '<div class="kpis">架空患者件数（この欄は日別表示中は非表示）</div>'+
 '<div class="santherese-nav">架空サブメニュー</div>'+
 '<div class="toolbar patient-search-toolbar"><input type="search" id="q" placeholder="漢字・フリガナ・ベッド番号で検索（患者一覧専用）"><button type="button" class="btn secondary">消去</button></div>'+
 '<div id="patientList">架空の患者一覧エリア</div>';
 if(instructions)main.prepend(instructions);
 $('ux43OpenDaily').onclick=showDaily;
 showDaily();
}
function showDaily(){
 $('ux27Daily')?.remove();
 const main=$('main');
 for(const item of main.querySelectorAll('.kpis,.santherese-nav,.toolbar,#patientList'))item.hidden=true;
 main.insertAdjacentHTML('beforeend',dailyMarkup());
 $('ux27Date').onchange=e=>{if(/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)){selectedDay=e.target.value;showDaily()}};
 $('ux27Back').onclick=()=>{
  $('ux27Daily')?.remove();
  for(const item of main.querySelectorAll('.kpis,.santherese-nav,.toolbar,#patientList'))item.hidden=false;
  main.classList.remove('ux43-daily-mode');
 };
 // Explicitly nonfunctional fake edit: real UX37 edit feature is not being tested here.
 main.querySelectorAll('.ux37-edit-note').forEach(b=>b.onclick=()=>alert('架空レイアウト確認用画面です。編集・保存の動作は今回のテスト対象外です。'));
 main.querySelectorAll('.ux27-patient').forEach(b=>b.onclick=()=>{
  const p=fakePatients.find(row=>row.id===b.dataset.ux27Id);
  if(!p)return;
  const modal=document.createElement('section');
  modal.className='ux43-fake-patient-modal';
  modal.innerHTML='<div class="ux43-fake-sheet"><button type="button" class="btn secondary" id="ux43FakeBack">← 回診メモ一覧へ戻る</button>'+
   '<h2>患者情報（架空）</h2><p><strong>'+esc(p.data['ベッド番号'])+'　'+esc(p.data['氏名'])+'</strong></p>'+
   '<p>この画面は患者情報に移動する動作の架空デモです。実際の患者情報や保存機能とはつながっていません。</p></div>';
  document.body.appendChild(modal);
  modal.querySelector('#ux43FakeBack').onclick=()=>modal.remove();
 });
}
base();
})();