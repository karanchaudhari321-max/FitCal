/* ===== ALL CALCULATOR LOGIC =====
   Each page calls only the function it needs.
   Element IDs follow a consistent pattern per calculator. */

/* ---- BMI ---- */
function calcBMI(){
  const kg=readWeight('bmi'),cm=readHeight('bmi');
  if(!kg||!cm){alert('Please enter weight and height.');return;}
  const h=cm/100,b=kg/(h*h);
  document.getElementById('bmi_v').textContent=b.toFixed(1);
  let c,col;
  if(b<18.5){c='Underweight';col='#3b82f6';}
  else if(b<25){c='Normal weight ✓';col='#10b981';}
  else if(b<30){c='Overweight';col='#f59e0b';}
  else{c='Obese';col='#ef4444';}
  const e=document.getElementById('bmi_c');e.textContent=c;e.style.color=col;
  document.getElementById('bmi_m').style.left=Math.max(0,Math.min(100,((b-15)/25)*100))+'%';
  const wu=document.getElementById('bmi_wu').value;
  document.getElementById('bmi_r').innerHTML=
    `<div><span>Healthy weight range</span><strong>${fmtWeight(18.5*h*h,wu)} – ${fmtWeight(24.9*h*h,wu)}</strong></div>`;
  lastResult=`My BMI is ${b.toFixed(1)} (${c})`;
  showResult('bmi_res');
}

/* ---- BMR ---- */
function calcBMR(){
  const kg=readWeight('bmr'),cm=readHeight('bmr'),a=val('bmr_age'),s=document.getElementById('bmr_sex').value;
  if(!kg||!cm||!a){alert('Please fill all fields.');return;}
  const b=10*kg+6.25*cm-5*a+(s==='male'?5:-161);
  document.getElementById('bmr_v').textContent=Math.round(b)+' kcal/day';
  document.getElementById('bmr_o').innerHTML=`<div><span>Per hour</span><strong>${Math.round(b/24)} kcal</strong></div>`;
  lastResult=`My BMR is ${Math.round(b)} kcal/day`;
  showResult('bmr_res');
}

/* ---- TDEE ---- */
function calcTDEE(){
  const kg=readWeight('t'),cm=readHeight('t'),a=val('t_age'),s=document.getElementById('t_sex').value,act=val('t_act');
  if(!kg||!cm||!a){alert('Please fill all fields.');return;}
  const b=10*kg+6.25*cm-5*a+(s==='male'?5:-161),t=b*act;
  document.getElementById('t_v').textContent=Math.round(t)+' kcal/day';
  document.getElementById('t_g').innerHTML=
    `<div><span>Weight loss (−0.5kg/wk)</span><strong>${Math.round(t-550)} kcal</strong></div>
     <div><span>Mild loss (−0.25kg/wk)</span><strong>${Math.round(t-275)} kcal</strong></div>
     <div><span>Mild gain (+0.25kg/wk)</span><strong>${Math.round(t+275)} kcal</strong></div>
     <div><span>Muscle gain (+0.5kg/wk)</span><strong>${Math.round(t+550)} kcal</strong></div>`;
  lastResult=`My maintenance calories: ${Math.round(t)} kcal/day`;
  showResult('t_res');
}

/* ---- Macro ---- */
function calcMacro(){
  const cal=val('m_cal'),g=document.getElementById('m_goal').value;
  if(!cal){alert('Please enter daily calories.');return;}
  const r={balanced:[.3,.4,.3],lowcarb:[.4,.2,.4],highcarb:[.25,.55,.2],keto:[.25,.05,.7]}[g];
  const p=Math.round(cal*r[0]/4),c=Math.round(cal*r[1]/4),f=Math.round(cal*r[2]/9);
  document.getElementById('m_o').innerHTML=
    `<div><span>🍗 Protein</span><strong>${p} g</strong></div>
     <div><span>🍞 Carbs</span><strong>${c} g</strong></div>
     <div><span>🥑 Fat</span><strong>${f} g</strong></div>`;
  lastResult=`Macros for ${cal} kcal: ${p}g protein, ${c}g carbs, ${f}g fat`;
  showResult('m_res');
}

/* ---- Calories Burned ---- */
function calcBurn(){
  const kg=readWeight('cb'),met=val('cb_met'),min=val('cb_min');
  if(!kg||!min){alert('Please enter weight and duration.');return;}
  const c=met*kg*(min/60);
  document.getElementById('cb_v').textContent=Math.round(c)+' kcal';
  document.getElementById('cb_o').innerHTML=`<div><span>Per minute</span><strong>${(c/min).toFixed(1)} kcal</strong></div>`;
  lastResult=`Burned about ${Math.round(c)} kcal`;
  showResult('cb_res');
}

/* ---- Body Fat (US Navy) ---- */
function calcBodyFat(){
  const mu=document.getElementById('bf_mu').value,f=x=>mu==='in'?val(x)*2.54:val(x);
  const cm=readHeight('bf'),s=document.getElementById('bf_sex').value,n=f('bf_neck'),w=f('bf_waist');
  let bf;
  if(s==='male'){
    if(!cm||!n||!w){alert('Please fill all fields.');return;}
    bf=495/(1.0324-0.19077*Math.log10(w-n)+0.15456*Math.log10(cm))-450;
  }else{
    const h=f('bf_hip');
    if(!cm||!n||!w||!h){alert('Please fill all fields.');return;}
    bf=495/(1.29579-0.35004*Math.log10(w+h-n)+0.221*Math.log10(cm))-450;
  }
  bf=Math.max(2,bf);
  document.getElementById('bf_v').textContent=bf.toFixed(1)+'%';
  const m=s==='male';let c;
  if(bf<(m?6:14))c='Essential fat';
  else if(bf<(m?14:21))c='Athletic 💪';
  else if(bf<(m?18:25))c='Fitness';
  else if(bf<(m?25:32))c='Average';
  else c='Above average';
  document.getElementById('bf_c').textContent=c;
  lastResult=`My body fat is about ${bf.toFixed(1)}% (${c})`;
  showResult('bf_res');
}

/* ---- Lean Body Mass (Boer) ---- */
function calcLeanMass(){
  const kg=readWeight('lm'),cm=readHeight('lm'),s=document.getElementById('lm_sex').value;
  if(!kg||!cm){alert('Please fill all fields.');return;}
  const lbm=s==='male'?0.407*kg+0.267*cm-19.2:0.252*kg+0.473*cm-48.3;
  const wu=document.getElementById('lm_wu').value;
  document.getElementById('lm_v').textContent=fmtWeight(lbm,wu);
  document.getElementById('lm_o').innerHTML=
    `<div><span>Fat mass</span><strong>${fmtWeight(kg-lbm,wu)}</strong></div>
     <div><span>Lean mass %</span><strong>${(lbm/kg*100).toFixed(1)}%</strong></div>`;
  lastResult=`My lean body mass is ${fmtWeight(lbm,wu)}`;
  showResult('lm_res');
}

/* ---- Ideal Weight ---- */
function calcIdealWeight(){
  const cm=readHeight('iw');
  if(!cm){alert('Please enter height.');return;}
  const o=Math.max(0,(cm-152.4)/2.54),s=document.getElementById('iw_sex').value,m=s==='male';
  const ro=(m?52:49)+(m?1.9:1.7)*o,mi=(m?56.2:53.1)+(m?1.41:1.36)*o,
        de=(m?50:45.5)+2.3*o,ha=(m?48:45.5)+(m?2.7:2.2)*o,avg=(ro+mi+de+ha)/4;
  const wu=document.getElementById('iw_wu').value;
  document.getElementById('iw_v').textContent=fmtWeight(avg,wu);
  document.getElementById('iw_o').innerHTML=
    `<div><span>Robinson</span><strong>${fmtWeight(ro,wu)}</strong></div>
     <div><span>Devine</span><strong>${fmtWeight(de,wu)}</strong></div>
     <div><span>Miller</span><strong>${fmtWeight(mi,wu)}</strong></div>
     <div><span>Hamwi</span><strong>${fmtWeight(ha,wu)}</strong></div>`;
  lastResult=`My ideal weight is about ${fmtWeight(avg,wu)}`;
  showResult('iw_res');
}

/* ---- Waist-to-Hip Ratio ---- */
function calcWHR(){
  const w=val('whr_w'),h=val('whr_h'),s=document.getElementById('whr_sex').value;
  if(!w||!h){alert('Please enter waist and hip.');return;}
  const r=w/h;
  document.getElementById('whr_v').textContent=r.toFixed(2);
  let c,col;const m=s==='male';
  if(r<(m?.9:.8)){c='Low risk ✓';col='#10b981';}
  else if(r<(m?1:.85)){c='Moderate risk';col='#f59e0b';}
  else{c='High risk';col='#ef4444';}
  const e=document.getElementById('whr_c');e.textContent=c;e.style.color=col;
  lastResult=`My waist-to-hip ratio is ${r.toFixed(2)} (${c})`;
  showResult('whr_res');
}

/* ---- Protein ---- */
function calcProtein(){
  const kg=readWeight('pr');
  if(!kg){alert('Please enter weight.');return;}
  const g=kg*val('pr_goal');
  document.getElementById('pr_v').textContent=Math.round(g)+' g/day';
  document.getElementById('pr_o').innerHTML=
    `<div><span>Per meal (4 meals)</span><strong>${Math.round(g/4)} g</strong></div>
     <div><span>≈ Eggs (6g each)</span><strong>${Math.round(g/6)}</strong></div>`;
  lastResult=`My daily protein target is ${Math.round(g)}g`;
  showResult('pr_res');
}

/* ---- Water ---- */
function calcWater(){
  const kg=readWeight('wt');
  if(!kg){alert('Please enter weight.');return;}
  const ml=kg*33+val('wt_ex'),u=document.getElementById('wt_u').value;
  const disp={l:(ml/1000).toFixed(1)+' L',ml:Math.round(ml)+' ml',
              oz:Math.round(ml/29.57)+' fl oz',cup:Math.round(ml/240)+' cups'}[u];
  document.getElementById('wt_v').textContent=disp;
  document.getElementById('wt_o').innerHTML=`<div><span>Glasses (250ml)</span><strong>${Math.round(ml/250)}</strong></div>`;
  lastResult=`I should drink about ${disp} of water daily`;
  showResult('wt_res');
}

/* ---- Intermittent Fasting ---- */
function calcFasting(){
  const h=parseFloat(document.getElementById('if_p').value),s=document.getElementById('if_start').value;
  if(!s){alert('Please enter start time.');return;}
  const start=new Date(s),end=new Date(start.getTime()+h*36e5),now=new Date(),left=end-now;
  const opt={weekday:'short',hour:'2-digit',minute:'2-digit'};
  document.getElementById('if_v').textContent=end.toLocaleString(undefined,opt);
  const status=left>0?`${Math.floor(left/36e5)}h ${Math.floor(left%36e5/6e4)}m remaining`:'✓ Fast complete!';
  document.getElementById('if_o').innerHTML=
    `<div><span>Status</span><strong>${status}</strong></div>
     <div><span>Eating window</span><strong>${24-h} hours</strong></div>`;
  lastResult=`My ${h}h fast ends ${end.toLocaleString(undefined,opt)}`;
  showResult('if_res');
}

/* ---- Steps to Calories ---- */
function calcSteps(){
  const kg=readWeight('sp'),steps=val('sp_steps'),f=val('sp_pace');
  if(!kg||!steps){alert('Please enter weight and steps.');return;}
  const cal=steps*f*(kg/70);
  document.getElementById('sp_v').textContent=Math.round(cal)+' kcal';
  document.getElementById('sp_o').innerHTML=`<div><span>Distance (approx)</span><strong>${(steps*0.000762).toFixed(2)} km</strong></div>`;
  lastResult=`${steps} steps ≈ ${Math.round(cal)} kcal burned`;
  showResult('sp_res');
}

/* ---- One Rep Max (Epley) ---- */
function calcORM(){
  const w=val('orm_w'),r=val('orm_r'),u=document.getElementById('orm_u').value;
  if(!w||!r){alert('Please enter weight and reps.');return;}
  const max=w*(1+r/30);
  document.getElementById('orm_v').textContent=Math.round(max)+' '+u;
  document.getElementById('orm_o').innerHTML=[[95,2],[90,4],[85,6],[80,8],[70,12]]
    .map(([p,reps])=>`<div><span>${p}% (~${reps} reps)</span><strong>${Math.round(max*p/100)} ${u}</strong></div>`).join('');
  lastResult=`My estimated 1RM is ${Math.round(max)} ${u}`;
  showResult('orm_res');
}

/* ---- Running Pace ---- */
function calcPace(){
  const d=val('pc_d'),u=document.getElementById('pc_u').value;
  const sec=(val('pc_h')||0)*3600+(val('pc_m')||0)*60+(val('pc_s')||0);
  if(!d||!sec){alert('Please enter distance and time.');return;}
  const fmt=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;
  const per=sec/d,pk=u==='mi'?per/1.60934:per;
  document.getElementById('pc_v').textContent=fmt(per)+' min/'+u;
  document.getElementById('pc_o').innerHTML=
    `<div><span>Per km</span><strong>${fmt(pk)}</strong></div>
     <div><span>Per mile</span><strong>${fmt(pk*1.60934)}</strong></div>
     <div><span>Speed</span><strong>${(3600/pk).toFixed(1)} km/h</strong></div>`;
  lastResult=`My pace is ${fmt(per)} min/${u}`;
  showResult('pc_res');
}

/* ---- Heart Rate Zones ---- */
function calcHeart(){
  const a=val('hr_age');
  if(!a){alert('Please enter age.');return;}
  const max=220-a,rest=val('hr_rest')||0,calc=p=>rest?Math.round((max-rest)*p+rest):Math.round(max*p);
  document.getElementById('hr_v').textContent=max+' bpm';
  document.getElementById('hr_o').innerHTML=[
    ['Zone 1 — Warm up (50-60%)',.5,.6],['Zone 2 — Fat burn (60-70%)',.6,.7],
    ['Zone 3 — Aerobic (70-80%)',.7,.8],['Zone 4 — Anaerobic (80-90%)',.8,.9],
    ['Zone 5 — Max (90-100%)',.9,1]
  ].map(([n,l,h])=>`<div><span>${n}</span><strong>${calc(l)}–${calc(h)} bpm</strong></div>`).join('');
  lastResult=`My max heart rate is ${max} bpm`;
  showResult('hr_res');
}

/* ---- Pregnancy Due Date ---- */
function calcPregnancy(){
  const l=document.getElementById('pg_lmp').value;
  if(!l){alert('Please select your last period date.');return;}
  const c=val('pg_c')||28,d=new Date(l),due=new Date(d);
  due.setDate(due.getDate()+280+(c-28));
  const t=new Date(),w=Math.floor((t-d)/(7*864e5)),dd=Math.floor((t-d)/864e5)%7;
  const o={year:'numeric',month:'long',day:'numeric'};
  document.getElementById('pg_v').textContent=due.toLocaleDateString(undefined,o);
  document.getElementById('pg_o').innerHTML=
    `<div><span>Current gestation</span><strong>${w}w ${dd}d</strong></div>
     <div><span>Trimester</span><strong>${w<13?'First':w<27?'Second':'Third'}</strong></div>`;
  lastResult=`Estimated due date: ${due.toLocaleDateString(undefined,o)}`;
  showResult('pg_res');
}

/* ---- Pregnancy Weight Gain ---- */
function calcPregWeight(){
  const kg=val('pw_w')*(document.getElementById('pw_wu').value==='lb'?0.453592:1);
  const cm=readHeight('pw'),week=val('pw_week')||0,twin=val('pw_twin')==1;
  if(!kg||!cm){alert('Please fill weight and height.');return;}
  const bmi=kg/((cm/100)**2);let lo,hi;
  if(bmi<18.5){lo=12.5;hi=18;}
  else if(bmi<25){lo=11.5;hi=16;}
  else if(bmi<30){lo=7;hi=11.5;}
  else{lo=5;hi=9;}
  if(twin){lo=16.8;hi=24.5;}
  const wu=document.getElementById('pw_wu').value;
  document.getElementById('pw_v').textContent=fmtWeight(lo,wu)+' – '+fmtWeight(hi,wu);
  document.getElementById('pw_o').innerHTML=
    `<div><span>Pre-pregnancy BMI</span><strong>${bmi.toFixed(1)}</strong></div>
     <div><span>Current week</span><strong>${week}</strong></div>`;
  lastResult=`Recommended pregnancy weight gain: ${fmtWeight(lo,wu)}–${fmtWeight(hi,wu)}`;
  showResult('pw_res');
}

/* ---- Ovulation ---- */
function calcOvulation(){
  const l=document.getElementById('ov_lmp').value;
  if(!l){alert('Please select date.');return;}
  const c=val('ov_c')||28,d=new Date(l),ov=new Date(d);
  ov.setDate(ov.getDate()+c-14);
  const s=new Date(ov);s.setDate(s.getDate()-5);
  const e=new Date(ov);e.setDate(e.getDate()+1);
  const o={month:'short',day:'numeric'};
  document.getElementById('ov_v').textContent=ov.toLocaleDateString(undefined,o);
  document.getElementById('ov_o').innerHTML=
    `<div><span>Fertile window</span><strong>${s.toLocaleDateString(undefined,o)} – ${e.toLocaleDateString(undefined,o)}</strong></div>`;
  lastResult=`Estimated ovulation: ${ov.toLocaleDateString(undefined,o)}`;
  showResult('ov_res');
}