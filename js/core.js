/* ===== SHARED CORE: theme, units, share/copy, toast ===== */

/* Theme toggle */
function toggleTheme(){
  const d=document.documentElement;
  const dark=d.getAttribute('data-theme')==='dark';
  d.setAttribute('data-theme',dark?'light':'dark');
  const btn=document.getElementById('themeBtn');
  if(btn) btn.textContent=dark?'🌙':'☀️';
  try{localStorage.setItem('theme',dark?'light':'dark')}catch(e){}
}
(function(){
  try{
    if(localStorage.getItem('theme')==='dark'){
      document.documentElement.setAttribute('data-theme','dark');
      document.addEventListener('DOMContentLoaded',()=>{
        const b=document.getElementById('themeBtn'); if(b) b.textContent='☀️';
      });
    }
  }catch(e){}
})();

/* Unit conversion */
const toKg={kg:1,lb:0.453592,st:6.35029};
const toCm={cm:1,m:100,in:2.54};
const val=id=>parseFloat(document.getElementById(id)?.value||0);

function readWeight(prefix){
  const w=document.getElementById(prefix+'_w');
  const wu=document.getElementById(prefix+'_wu');
  if(!w||!wu) return 0;
  return parseFloat(w.value||0)*toKg[wu.value];
}
function readHeight(prefix){
  const hu=document.getElementById(prefix+'_hu');
  if(!hu) return 0;
  const u=hu.value;
  if(u==='ftin'){
    const ft=document.getElementById(prefix+'_ft');
    const inch=document.getElementById(prefix+'_in');
    return ((ft?parseFloat(ft.value):0)||0)*30.48+((inch?parseFloat(inch.value):0)||0)*2.54;
  }
  const h=document.getElementById(prefix+'_h');
  return (h?parseFloat(h.value):0)*toCm[u];
}
function fmtWeight(kg,unit){
  if(unit==='lb') return (kg/0.453592).toFixed(1)+' lb';
  if(unit==='st') return (kg/6.35029).toFixed(1)+' st';
  return kg.toFixed(1)+' kg';
}
function toggleFtIn(prefix,v){
  const f=document.getElementById(prefix+'_ftin');
  const m=document.getElementById(prefix+'_h');
  if(!f||!m) return;
  if(v==='ftin'){f.style.display='flex';m.style.display='none';}
  else{f.style.display='none';m.style.display='block';}
}
function showResult(id){
  const el=document.getElementById(id);
  if(el) el.classList.add('show');
}

/* Share / copy */
let lastResult='';
function copyResult(){
  if(navigator.clipboard&&lastResult){
    navigator.clipboard.writeText(lastResult+' — '+location.href).then(showToast).catch(()=>{});
  }
}
function shareResult(){
  if(navigator.share&&lastResult){
    navigator.share({title:'FitCalc Result',text:lastResult,url:location.href}).catch(()=>copyResult());
  }else{
    copyResult();
  }
}
function showToast(){
  const t=document.getElementById('toast');
  if(!t) return;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),1700);
}
