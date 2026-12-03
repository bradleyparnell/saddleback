// Products: titles, prices, colors and in-stock status pulled from Saddleback Shopify (Dec 2, 2026)
const COLORS = { 'Tobacco':'#a8642c', 'Chestnut':'#7a3f1d', 'Dark Coffee Brown':'#3e2518', 'Black':'#1a1a1a', 'Clay':'#b8875a', 'Old Veg':'#c99a62' };
const PRODUCTS = [
  { t:'Front Pocket Briefcase', p:679, img:'p_fpb-1', alt:'p_fpb-0', c:['Tobacco','Chestnut','Dark Coffee Brown','Black'], tags:['bag'], badge:'Best Seller', dave:true, m:'Fits a 15" laptop + a week of files' },
  { t:'Tank Backpack', p:579, img:'l_tank-17', alt:'l_tank-16', c:['Tobacco','Chestnut','Dark Coffee Brown','Black'], tags:['bag'], m:'The legend. Hauls everything.' },
  { t:'Small Front Pocket Backpack', p:449, img:'p_sfpbp-0', alt:'l_sfpb-3', c:['Tobacco','Chestnut','Dark Coffee Brown'], tags:['bag','new'], badge:'New', m:'Finally!!! The compact one.' },
  { t:'Fourteener Thin Briefcase', p:379, img:'l_fourteener-2', alt:'l_fourteener-21', c:['Tobacco','Chestnut','Dark Coffee Brown','Black','Clay','Old Veg'], tags:['bag'], m:'Slim enough for the boardroom' },
  { t:'Deep Pocket Backpack', p:599, img:'l_deep-11', alt:'l_deep-10', c:['Tobacco','Chestnut','Dark Coffee Brown'], tags:['bag'], m:'Opens wide like a doctor\'s bag' },
  { t:'12" Drawstring Backpack', p:299, img:'l_draw-2', alt:'l_draw-7', c:['Tobacco','Dark Coffee Brown','Black'], tags:['bag','small'], m:'Light, simple, goes anywhere' },
  { t:'Everyday Purse', p:249, img:'p_purse2-0', alt:'l_purse-7', c:['Tobacco','Dark Coffee Brown','Black'], tags:['bag','small'], badge:'Love41', m:'Classic doctor-bag silhouette' },
  { t:'Medium Bifold Wallet', p:89, img:'l_bifold-6', alt:'l_bifold-10', c:['Tobacco','Chestnut','Dark Coffee Brown','Black'], tags:['small'], m:'Pigskin lined. Thin. Tough.' },
];
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

// Render product grid
const grid = $('#productGrid');
grid.innerHTML = PRODUCTS.map((x,i) => `
  <article class="card" data-tags="${x.tags.join(' ')}">
    <div class="media">
      ${x.badge ? `<span class="badge ${x.badge==='New'?'new':''}">${x.badge}</span>` : ''}
      ${x.dave ? `<span class="dave">Dave's pick</span>` : ''}
      <img src="img/${x.img}.jpg" alt="${x.t}" loading="lazy">
      <img class="alt" src="img/${x.alt}.jpg" alt="" loading="lazy">
      <button class="quick" data-i="${i}">Quick Add · ${x.c[0]}</button>
    </div>
    <div class="info">
      <div><h3>${x.t}</h3><p class="meta">${x.m}</p>
        <div class="swatches">${x.c.map((c,j)=>`<span class="sw ${j===0?'on':''}" title="${c}" data-c="${c}" style="background:${COLORS[c]}"></span>`).join('')}</div>
      </div>
      <span class="price">$${x.p}<small class="per-year">$${(x.p/100).toFixed(2)}/yr*</small></span>
    </div>
  </article>`).join('');

grid.addEventListener('click', e => {
  const sw = e.target.closest('.sw');
  if (sw) { const card = sw.closest('.card'); $$('.sw', card).forEach(s=>s.classList.remove('on')); sw.classList.add('on');
    $('.quick', card).textContent = 'Quick Add · ' + sw.dataset.c; return; }
  const q = e.target.closest('.quick');
  if (q) { const x = PRODUCTS[q.dataset.i]; const color = q.textContent.split('· ')[1]; addToCart(`${x.t} (${color})`); }
});

$$('.tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.tab').forEach(t=>t.classList.remove('active')); tab.classList.add('active');
  const f = tab.dataset.filter;
  $$('.card').forEach(c => c.classList.toggle('hide', f!=='all' && !c.dataset.tags.includes(f)));
}));

// Cart + toast
let cart = 0;
function addToCart(name){
  cart++; const b = $('#cartCount'); b.textContent = cart; b.classList.add('bump'); setTimeout(()=>b.classList.remove('bump'),300);
  toast(`Added: ${name}. Good choice. Your grandkids thank you.`);
}
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2600); }

// Sticky header shrink
addEventListener('scroll', () => $('#header').classList.toggle('scrolled', scrollY > 120), { passive:true });

// Bag finder
const QUESTIONS = [
  { q:'Where is it going most days?', o:[['💼','The office','Meetings, commutes, coffee shops'],['✈️','Travel','Airports, hotels, weekends away'],['🌲','Outdoors','Trails, safaris, the back 40'],['☕','Everywhere','A little bit of everything']] },
  { q:'What are you hauling?', o:[['💻','Laptop + files','The full work kit'],['🧳','A weekend\'s worth','Clothes, gear, the works'],['🔑','Just the essentials','Phone, wallet, keys, book']] },
  { q:'How do you like to carry?', o:[['🎒','On my back','Hands free'],['👜','Shoulder or hand','Classic and polished']] },
];
const RESULTS = {
  officeback:3, officehand:0, travelback:1, travelhand:0, outdoorsback:1, outdoorshand:4, everywhereback:2, everywherehand:6,
  essentialsback:5, essentialshand:6, laptophand:0, laptopback:2,
};
const WHY = {
  0:'Room for a 15" laptop and a week of paperwork, with front pockets that make digging around a thing of the past. Our best seller for a reason.',
  1:'The bag that built the legend. Swallows a weekend of gear and still looks better after a decade of airports.',
  2:'Everything you loved about our backpacks in a size that works every single day. Fits a laptop without the bulk.',
  3:'Slim, sharp and tough as nails. Laptop, charger, notebook and done. Looks great in a suit or jeans.',
  4:'Opens wide like a doctor\'s bag so you can actually see your gear. Built for rough country.',
  5:'Light, simple and ready for anything. The easiest way to start your Saddleback collection.',
  6:'The everyday carry that goes from work to dinner. Classic shape, ridiculously tough.',
};
let step=0, answers=[];
function renderFinder(){
  const body=$('#finderBody'); $('#finderBar').style.width = (step/QUESTIONS.length*100)+'%';
  if(step < QUESTIONS.length){
    const Q=QUESTIONS[step];
    body.innerHTML = `<p class="q-step">Question ${step+1} of ${QUESTIONS.length}</p><h3 class="q-title">${Q.q}</h3>
      <div class="opts">${Q.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="ico">${o[0]}</span><span><b>${o[1]}</b><small>${o[2]}</small></span></button>`).join('')}</div>`;
    $$('.opt',body).forEach(b=>b.onclick=()=>{answers.push(+b.dataset.i); step++; renderFinder();});
  } else {
    const where=['office','travel','outdoors','everywhere'][answers[0]], what=answers[1], how=answers[2]===0?'back':'hand';
    let key = where+how; if(what===2) key='essentials'+how; if(what===0 && where!=='office') key='laptop'+how;
    const idx = RESULTS[key] ?? 0, x = PRODUCTS[idx];
    const ALT = {0:3,1:4,2:5,3:0,4:1,5:2,6:5}; const y = PRODUCTS[ALT[idx]];
    body.innerHTML = `<div class="result"><img src="img/${x.alt}.jpg" alt="${x.t}"><div><p class="q-step">Your match</p><h3>${x.t}</h3><p>${WHY[RESULTS[key] ?? 0]}</p><div class="price">From $${x.p}</div><button class="btn btn-leather" id="finderAdd">Add to Cart</button></div></div>
      <div class="runner-up"><img src="img/${y.img}.jpg" alt=""><span>Runner-up: <b>${y.t}</b> · $${y.p}</span></div>
      <form class="save-match" id="saveMatch"><input type="email" required placeholder="Email me my match (and nothing annoying)" aria-label="Email"><button class="btn btn-dark" type="submit">Send</button></form>
      <button class="restart" id="restart">Start over</button>`;
    $('#saveMatch').onsubmit=e=>{e.preventDefault(); e.target.outerHTML='<p class="script">Sent. Check your inbox, not your spam.</p>';};
    $('#finderAdd').onclick=()=>addToCart(x.t); $('#restart').onclick=()=>{step=0;answers=[];renderFinder();};
  }
}
renderFinder();

// Anatomy hotspots
const PARTS = [
  ['Full-grain leather','The thickest, toughest outer layer of the hide. Nothing sanded off, nothing glued together. It scratches, scars and gets better looking every year.'],
  ['No zippers. Ever.','Zippers are the first thing to fail on a bag. So we left them off. Straps and buckles don\'t blow out halfway through a trip.'],
  ['Heavy-duty polyester thread','The same kind of thread used to stitch sails. Stronger than nylon and won\'t rot when it gets wet.'],
  ['Pigskin lining','Pigskin is one of the most durable linings there is. It won\'t tear or fray like fabric, so the inside lasts as long as the outside.'],
  ['Solid hardware','Heavy buckles and rivets instead of plastic clips or magnets. Nothing in here is designed to wear out.'],
];
$$('.hotspot').forEach(h => h.addEventListener('click', () => {
  $$('.hotspot').forEach(x=>x.classList.remove('active')); h.classList.add('active');
  const [title,txt]=PARTS[h.dataset.i], d=$('#anatomyDetail');
  d.style.animation='none'; d.offsetHeight; d.style.animation='';
  d.innerHTML = `<span class="num">0${+h.dataset.i+1}</span><h4>${title}</h4><p>${txt}</p>`;
}));

// Count-up stats
const io = new IntersectionObserver(es => es.forEach(e => { if(!e.isIntersecting) return; io.unobserve(e.target);
  const end=+e.target.dataset.count, start=end>1000?1900:0, t0=performance.now();
  const tick=t=>{const k=Math.min(1,(t-t0)/1400); e.target.textContent=Math.round(start+(end-start)*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(tick);}; requestAnimationFrame(tick);
}), { threshold:.5 });
$$('[data-count]').forEach(el=>io.observe(el));

// Patina slider
const pw=$('#patina'), pn=$('#patinaNew'), ph=$('#patinaHandle'); let drag=false;
function setP(x){ const r=pw.getBoundingClientRect(); const pct=Math.max(2,Math.min(98,(x-r.left)/r.width*100)); pn.style.clipPath=`inset(0 ${100-pct}% 0 0)`; ph.style.left=pct+'%'; }
pw.addEventListener('pointerdown',e=>{drag=true;setP(e.clientX);pw.setPointerCapture(e.pointerId)});
pw.addEventListener('pointermove',e=>drag&&setP(e.clientX));
pw.addEventListener('pointerup',()=>drag=false);

// Strategy notes
let n=0; $$('[data-note]').forEach(el => { n++; const b=document.createElement('div'); b.className='note-badge'; b.innerHTML=`<b>${n}</b>${el.dataset.note}`; el.appendChild(b); });
$('#notesToggle').addEventListener('click', e => { const on=document.body.classList.toggle('notes-on'); e.currentTarget.setAttribute('aria-pressed',on);
  e.currentTarget.innerHTML = `<span class="dot"></span> ${on?'Hide':'Show'} strategy notes`; });
