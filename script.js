'use strict';
const menu = document.querySelector('#menu');
const nav = document.querySelector('#links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const filters=document.querySelectorAll('.filter');
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  document.querySelectorAll('[data-topic]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.topic!==button.dataset.filter;});
}));
const questions=['Би ачаалал ихтэй мэт мэдэрсэн.','Анхаарлаа төвлөрүүлэхэд хэцүү байсан.','Нойр, амралт хангалтгүй санагдсан.','Сэтгэл хөдлөлөө зохицуулахад хэцүү байсан.','Өөртөө цаг гаргах боломж бага байсан.'];
const choices=['Үгүй','Заримдаа','Олон удаа'];
const holder=document.querySelector('#questions');
questions.forEach((q,i)=>{
  const field=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=`${i+1}. ${q}`;field.append(legend);
  choices.forEach((choice,j)=>{const label=document.createElement('label');label.className='option';const input=document.createElement('input');input.type='radio';input.name=`q${i}`;input.value=String(j);input.required=true;label.append(input,document.createTextNode(choice));field.append(label);});holder.append(field);
});
const quiz=document.querySelector('#quiz');const result=document.querySelector('#result');
quiz.addEventListener('submit',e=>{
  e.preventDefault();if(!quiz.reportValidity())return;
  const values=[...new FormData(quiz).values()].map(Number);if(values.length!==questions.length)return;
  const count=values.filter(n=>n===2).length;
  result.textContent=`Таны ${count} хариулт “Олон удаа” байна. ${count>0?'Тэдгээрийг ажиглаж, танд хамгийн хэрэгтэй нэг өөрчлөлтөө сонгоорой.':'Өдөр тутмын хэрэгцээ, амралтдаа цаашид ч анхаараарай.'} Хэрэв хүндрэл үргэлжилж эсвэл өдөр тутмын амьдралд нөлөөлж байвал мэргэжлийн хүнтэй ярилцаарай. Энэ нь онош, эрсдэлийн үнэлгээ биш.`;
  result.hidden=false;
});
quiz.addEventListener('reset',()=>{result.hidden=true;result.textContent='';});
quiz.addEventListener('change',()=>{result.hidden=true;});
const start=document.querySelector('#start'),stop=document.querySelector('#stop'),orb=document.querySelector('#orb'),phase=document.querySelector('#phase'),timer=document.querySelector('#timer');
let interval=null;let started=0;const total=48;
function resetBreath(done=false){clearInterval(interval);interval=null;orb.classList.remove('in');phase.textContent=done?'Дууслаа':'Бэлэн';timer.textContent=done?'Дасгал дууслаа. Өөрийн мэдрэмжийг анзаараарай.':'48 секунд · 6 мөчлөг';start.disabled=false;stop.disabled=true;}
function tick(){const elapsed=Math.floor((performance.now()-started)/1000);if(elapsed>=total){resetBreath(true);return;}const inhale=elapsed%8<4;orb.classList.toggle('in',inhale);const next=inhale?'Амьсгаа авах':'Амьсгаа гаргах';if(phase.textContent!==next)phase.textContent=next;timer.textContent=`${total-elapsed} секунд үлдлээ`;}
start.addEventListener('click',()=>{if(interval!==null)return;started=performance.now();start.disabled=true;stop.disabled=false;tick();interval=setInterval(tick,200);});
stop.addEventListener('click',()=>resetBreath());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&interval!==null)resetBreath();});
const moods=document.querySelectorAll('[data-mood]');const moodResult=document.querySelector('#mood-result');const suggestions={Тайван:'Энэ мэдрэмжийг анзаарч, танд юу нөлөөлснийг бодоорой.',Баяртай:'Тааламжтай мөчөө анзаарч, хүсвэл ойр хүнтэйгээ хуваалцаарай.',Ядарсан:'Боломжтой бол ус ууж, богино завсарлага авч үзээрэй.',Түгшсэн:'Өөрт тухтай орчинд амьсгалаа хүчлэхгүйгээр тайвшрах, итгэдэг хүнтэй ярилцахыг туршаарай.',Гунигтай:'Өөртөө зөөлөн хандаж, итгэдэг хүнтэйгээ ярилцах боломж гаргаарай.'};
moods.forEach(b=>b.addEventListener('click',()=>{moods.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));moodResult.textContent=`${b.dataset.mood}: ${suggestions[b.dataset.mood]} Сонголт хадгалагдахгүй.`;}));
