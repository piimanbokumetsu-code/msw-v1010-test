/* UX40 fictional fixture: no production data, save, storage, or recording. */
var state={patients:[{"id":"fake-purple-doctor","data":{"ＩＤ":"FAKE-A001","氏名":"架空患者A","主治医":"","病名":"架空の病名","市町村":"架空町","ベッド番号":""}},{"id":"fake-purple-diagnosis","data":{"ＩＤ":"FAKE-B002","氏名":"架空患者B","主治医":"架空医師","病名":"","市町村":"架空町","ベッド番号":""}},{"id":"fake-purple-address","data":{"ＩＤ":"FAKE-C003","氏名":"架空患者C","主治医":"架空医師","病名":"架空の病名","市町村":"","ベッド番号":""}},{"id":"fake-red","data":{"ＩＤ":"","氏名":"架空患者D","主治医":"","病名":"","市町村":"","ベッド番号":""}},{"id":"fake-normal","data":{"ＩＤ":"FAKE-E005","氏名":"架空患者E","主治医":"架空医師","病名":"架空の病名","市町村":"架空町","ベッド番号":""}}]};
function patientDisplayFlags(p){return{idMissing:!String(p?.data?.['ＩＤ']??'').trim()};}
window.drawPatientList=function(){
 const row=document.querySelector('#ux10Tray .ux10-row');
 row.replaceChildren();
 for(const p of state.patients){
  const card=document.createElement('div');card.className='ux10-person';
  card.dataset.ux11Id=p.id;
  const name=document.createElement('strong');name.textContent=p.data['氏名'];
  const note=document.createElement('small');note.textContent='その他・未配置';
  card.append(name,note);row.appendChild(card);
 }
};
document.body.classList.add('ux10-active');
