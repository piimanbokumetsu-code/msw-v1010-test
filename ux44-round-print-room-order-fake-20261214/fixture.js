/* UX44 isolated fictional print fixture. NO IDB/localStorage/network/patient records.
   The actual production UX37 print script is loaded after this fixture. */
(function(){
'use strict';
const today=new Date();
const localDate=()=>[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
const stamp=(h,m)=>new Date(today.getFullYear(),today.getMonth(),today.getDate(),h,m,0,0).toISOString();
const patients=[
 {id:'F-205',data:{'ベッド番号':'205-2','氏名':'架空 四郎'},notes:[{type:'回診メモ',at:stamp(10,40),text:'転院先の調整について家族と相談した。'}]},
 {id:'F-ICU',data:{'ベッド番号':'ICU1-3','氏名':'架空 五郎'},notes:[{type:'回診メモ',at:stamp(9,25),text:'ICUから一般病棟への転床について検討。'}]},
 {id:'F-203',data:{'ベッド番号':'203-7','氏名':'架空 三郎'},notes:[{type:'回診メモ',at:stamp(11,12),text:'退院後の生活環境について説明した。'}]},
 {id:'F-201',data:{'ベッド番号':'201-2','氏名':'架空 花子'},notes:[
  {type:'回診メモ',at:stamp(11,5),text:'介護サービスの利用について継続相談。'},
  {type:'回診メモ',at:stamp(8,50),text:'ご家族より自宅退院への希望あり。'}]},
 {id:'F-NONE',data:{'ベッド番号':'未配置','氏名':'架空 六郎'},notes:[{type:'回診メモ',at:stamp(12,30),text:'病室未配置の架空記録。'}]},
 {id:'F-202',data:{'ベッド番号':'202-1','氏名':'架空 太郎'},notes:[{type:'回診メモ',at:stamp(9,5),text:'住宅改修について次回も確認する。'}]}
];
window.UX27Host=Object.freeze({
 activePatients:()=>patients,
 unlocked:()=>true
});
window.officialBeds=()=>['201-1','201-2','202-1','203-7','205-2','ICU1-3','ICU2-1','ICU3-1'];
// The fixture disables printing physical output; only on-screen preview is tested.
window.print=()=>{alert('架空テストでは実際の印刷を行いません。プレビューのみ確認してください。');};
document.getElementById('ux27Date').value=localDate();
})();