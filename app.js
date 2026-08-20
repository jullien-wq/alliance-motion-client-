// Reveal-on-scroll
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.fade').forEach(el=>{
  if(reducedMotion){ el.classList.add('in'); return; }
  const io=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting)x.target.classList.add('in')}),{threshold:.08});
  io.observe(el);
});

// Mobile menu
const menu=document.querySelector('.mobile-menu');
const nav=document.querySelector('.nav-links');
if(menu && nav){
  menu.addEventListener('click',()=>{
    const open=nav.classList.toggle('mobile-open');
    menu.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    document.body.style.overflow=open?'hidden':'';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('mobile-open'); menu.classList.remove('open'); document.body.style.overflow='';
  }));
}

// Interactive body region selector (hover desktop, tap mobile)
function selectBody(a){
  document.querySelectorAll('[data-body]').forEach(x=>x.classList.remove('active'));
  a.classList.add('active');
  const title=document.querySelector('#body-title'); if(title) title.textContent=a.dataset.body;
  const cta=document.querySelector('#body-cta'); if(cta){cta.textContent='Explore '+a.dataset.body+' Care →';cta.href=a.dataset.href||'knee-v2.html';}
}
document.querySelectorAll('[data-body]').forEach(a=>{
  a.addEventListener('mouseenter',()=>selectBody(a));
  a.addEventListener('click',e=>{if(window.innerWidth<=760){e.preventDefault();selectBody(a);setTimeout(()=>{location.href=a.dataset.href||'knee-v2.html'},180)}});
});

// Inject a mobile conversion bar on every page
if(!document.querySelector('.mobile-quickbar')){
  const bar=document.createElement('div');
  bar.className='mobile-quickbar';
  bar.innerHTML='<a class="call" href="tel:8773336579">Call Alliance</a><a class="book" href="appointment.html">Request Appointment</a>';
  document.body.appendChild(bar);
}

// Subtle nav shadow after scroll
const header=document.querySelector('.nav');
if(header){window.addEventListener('scroll',()=>header.style.boxShadow=window.scrollY>12?'0 8px 30px rgba(4,38,66,.08)':'none',{passive:true});}

// v5 cinematic intro + body-stage hotspots
const intro=document.querySelector('#cinematic-intro');
const skip=document.querySelector('#intro-skip');
function closeIntro(){ if(intro){ intro.classList.add('done'); sessionStorage.setItem('allianceIntroSeen','1'); } }
if(intro){
  if(sessionStorage.getItem('allianceIntroSeen') || reducedMotion) intro.classList.add('done');
  else setTimeout(closeIntro,2600);
  if(skip) skip.addEventListener('click',closeIntro);
}
document.querySelectorAll('.hotspot').forEach(h=>h.addEventListener('click',()=>{
  document.querySelectorAll('.hotspot').forEach(x=>x.classList.remove('active')); h.classList.add('active');
  const region=h.dataset.region; const r=document.querySelector('#stage-region'); if(r) r.textContent=region.toUpperCase();
  const match=[...document.querySelectorAll('[data-body]')].find(x=>x.dataset.body===region); if(match) selectBody(match);
  if(region==='Knee') setTimeout(()=>location.href='knee-v2.html',260);
}));

// v6 interactive knee concerns
const kneeCopy={
  ligament:{index:'01',title:'ACL & Ligament Concerns',copy:'Explain what the knee structure does, what patients may notice, what questions a specialist may ask, and how Alliance can connect them to the right type of care.'},
  meniscus:{index:'02',title:'Meniscus & Cartilage',copy:'Use clear visual education to help patients understand the role of cartilage, common concerns and the kinds of next steps they may discuss with a specialist.'},
  arthritis:{index:'03',title:'Arthritis & Joint Mobility',copy:'Show conservative and surgical care pathways responsibly, while reinforcing that treatment depends on the individual patient and clinical evaluation.'},
  sports:{index:'04',title:'Sports-Related Knee Pain',copy:'Connect activity goals, movement concerns and recovery education to relevant Alliance specialties without turning the experience into an automated diagnosis.'}
};
document.querySelectorAll('.knee-tab').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.knee-tab').forEach(x=>x.classList.remove('active'));btn.classList.add('active');
  const d=kneeCopy[btn.dataset.knee]; if(!d)return;
  const idx=document.querySelector('.knee-detail-index'), title=document.querySelector('#knee-detail-title'), copy=document.querySelector('#knee-detail-copy');
  if(idx)idx.textContent=d.index;if(title)title.textContent=d.title;if(copy)copy.textContent=d.copy;
}));

// v6 demo booking interactions
const regionButtons=document.querySelectorAll('.region-choice button');
regionButtons.forEach(btn=>btn.addEventListener('click',()=>{regionButtons.forEach(x=>x.classList.remove('active'));btn.classList.add('active')}));
const demoBooking=document.querySelector('#demo-booking');
if(demoBooking){demoBooking.addEventListener('submit',e=>{e.preventDefault();const done=document.querySelector('#done');if(done){done.hidden=false;done.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'nearest'});}})}
