
(function(){
const rows=document.querySelector('.basic-form-rows');
const next=document.querySelector('.basic-r2');
const diagnosis=document.querySelector('#ux41Diagnosis');
const remeasure=()=>requestAnimationFrame(()=>diagnosis?.dispatchEvent(new Event('change',{bubbles:false})));

document.getElementById('ux41SimWhole').onclick=()=>{rows.style.transform='translateY(118px)';remeasure();};
document.getElementById('ux41SimGap').onclick=()=>{next.style.marginTop='6px';remeasure();};
document.getElementById('ux41SimReset').onclick=()=>{rows.style.transform='';next.style.marginTop='';remeasure();};
})();
