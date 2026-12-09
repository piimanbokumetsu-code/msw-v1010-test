/* Build fictional cards through the production addon. */
window.drawPatientList();
document.getElementById('testCounts').textContent=
 '紫 '+document.querySelectorAll('#ux10Tray .ux10-person.ux32-info-missing').length+'人／'+
 '赤 '+document.querySelectorAll('#ux10Tray .ux10-person.ux32-id-missing').length+'人／'+
 '通常 '+document.querySelectorAll('#ux10Tray .ux10-person:not(.ux32-info-missing):not(.ux32-id-missing)').length+'人';
const found=Array.from(document.querySelectorAll('#ux10Tray .ux10-person'));
const expected=['ux32-info-missing','ux32-info-missing','ux32-info-missing','ux32-id-missing','normal'];
const pass=found.length===5&&found.every((el,i)=>expected[i]==='normal'?
  !el.classList.contains('ux32-info-missing')&&!el.classList.contains('ux32-id-missing'):
  el.classList.contains(expected[i])&&
  !(el.classList.contains('ux32-info-missing')&&el.classList.contains('ux32-id-missing'))
);
document.getElementById('testResult').textContent=pass?'架空患者5件の自動判定：5/5 合格':'自動判定：不一致（修正確認が必要です）';
document.getElementById('testResult').dataset.pass=pass?'yes':'no';
