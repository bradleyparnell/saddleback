// Products: titles, prices, colors and in-stock status pulled from Saddleback Shopify (Dec 2, 2026)
const COLORS = { 'Tobacco':'#a8642c', 'Chestnut':'#7a3f1d', 'Dark Coffee Brown':'#3e2518', 'Black':'#1a1a1a', 'Clay':'#b8875a', 'Old Veg':'#c99a62' };
const PRODUCTS = [
  { t:'Front Pocket Briefcase', r:121, p:679, img:'p_fpb-1', alt:'p_fpb-0', c:['Tobacco','Chestnut','Dark Coffee Brown','Black'], tags:['bag'], badge:'Best Seller', dave:true, m:'Fits 17″ laptops · Hidden pockets · False bottom' },
  { t:'Tank Backpack', r:101, p:579, img:'l_tank-17', alt:'l_tank-16', c:['Tobacco','Chestnut','Dark Coffee Brown','Black'], tags:['bag'], m:'Fits 17″ laptops · Laptop and tablet sleeves' },
  { t:'Small Front Pocket Backpack', r:3, p:449, img:'p_sfpbp-0', alt:'l_sfpb-3', c:['Tobacco','Chestnut','Dark Coffee Brown'], tags:['bag','new'], badge:'New', m:'Finally!!! Our compact everyday pack' },
  { t:'Fourteener Thin Briefcase', r:132, p:379, img:'l_fourteener-2', alt:'l_fourteener-21', c:['Tobacco','Chestnut','Dark Coffee Brown','Black','Clay','Old Veg'], tags:['bag'], m:'Fits a 14″ MacBook Pro · Slim profile' },
  { t:'Deep Pocket Backpack', r:40, p:599, img:'l_deep-11', alt:'l_deep-10', c:['Tobacco','Chestnut','Dark Coffee Brown'], tags:['bag'], m:'Opens wide · Fits overhead and under the seat' },
  { t:'12" Drawstring Backpack', r:13, p:299, img:'l_draw-2', alt:'l_draw-7', c:['Tobacco','Dark Coffee Brown','Black'], tags:['bag','small'], m:'Fits a 14″ MacBook Pro · Tumbled leather' },
  { t:'Everyday Purse', r:15, p:249, img:'p_purse2-0', alt:'l_purse-7', c:['Tobacco','Dark Coffee Brown','Black'], tags:['bag','small'], badge:'Love41', m:'Tumbled leather · Key clip inside' },
  { t:'Medium Bifold Wallet', r:390, p:89, img:'l_bifold-6', alt:'l_bifold-10', c:['Tobacco','Chestnut','Dark Coffee Brown','Black'], tags:['small'], m:'RFID blocking · Pigskin lined' },
];
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

// Render product grid
const grid = $('#productGrid');
grid.innerHTML = PRODUCTS.map((x,i) => `
  <article class="card" data-tags="${x.tags.join(' ')}">
    <div class="media">
      ${x.badge ? `<span class="badge ${x.badge==='New'?'new':''}">${x.badge}</span>` : ''}
      ${x.dave ? `<span class="dave">Dave’s pick</span>` : ''}
      <img src="img/${x.img}.jpg" alt="${x.t}" loading="lazy">
      <img class="alt" src="img/${x.alt}.jpg" alt="" loading="lazy">
      <button class="quick" data-i="${i}">Quick Add · ${x.c[0]}</button>
    </div>
    <div class="info">
      <h3>${x.t}</h3>
      <p class="rating">${x.r>=10?`<span class="stars">★★★★★</span> ${x.r.toLocaleString()} reviews`:`<span class="fresh">Just released</span>`}</p>
      <p class="meta">${x.m}</p>
      <div class="buy-row">
        <div class="swatches">${x.c.map((c,j)=>`<span class="sw ${j===0?'on':''}" title="${c}" data-c="${c}" style="background:${COLORS[c]}"></span>`).join('')}</div>
        <span class="price">$${x.p}<small class="per-year">$${(x.p/100).toFixed(2)} a year*</small></span>
      </div>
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
  toast(`Added: ${name}. Your grandkids thank you.`);
}
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2600); }

// Sticky header shrink
addEventListener('scroll', () => $('#header').classList.toggle('scrolled', scrollY > 120), { passive:true });

// Bag finder
const QUESTIONS = [
  { q:'Where is it going most days?', o:[['brief','The office','Meetings, commutes, coffee shops'],['plane','Travel','Airports, hotels, weekends away'],['tree','Outdoors','Trails, safaris, the back 40'],['cup','Everywhere','A little bit of everything']] },
  { q:'What are you hauling?', o:[['laptop','Laptop + files','The full work kit'],['bag','A weekend’s worth','Clothes, gear, the works'],['key','Just the essentials','Phone, wallet, keys, book']] },
  { q:'How do you like to carry?', o:[['pack','On my back','Hands free'],['hand','Shoulder or hand','Classic and polished']] },
];
const RESULTS = {
  officeback:3, officehand:0, travelback:1, travelhand:0, outdoorsback:1, outdoorshand:4, everywhereback:2, everywherehand:6,
  essentialsback:5, essentialshand:6, laptophand:0, laptopback:2,
};
const WHY = {
  0:'Fits a 17″ laptop, with hidden pockets behind the front pockets and a false bottom. Our best seller for a reason.',
  1:'The bag that built the legend. Swallows a weekend of gear and still looks better after a decade of airports.',
  2:'Everything people love about our backpacks, in a size that works every single day.',
  3:'Slim, sharp and tough as nails. Fits a 14″ MacBook Pro and looks right in a suit or jeans.',
  4:'Opens wide so you can actually see your gear, and fits in the overhead bin or under the seat.',
  5:'Light, simple and ready for anything. The easiest way to start your Saddleback collection.',
  6:'The everyday carry that goes from work to dinner. Classic shape, ridiculously tough.',
};
const sv=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const ICON={brief:sv('<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V5h6v2M3 12h18"/>'),plane:sv('<path d="M2 13l20-8-6 16-3-7z"/><path d="M13 14l-4 3"/>'),tree:sv('<path d="M12 3l5 7h-3l4 6H6l4-6H7z"/><path d="M12 16v5"/>'),cup:sv('<path d="M4 9h13v5a5 5 0 01-5 5H9a5 5 0 01-5-5z"/><path d="M17 11h1.5a2 2 0 010 4H17M8 3v3M12 3v3"/>'),laptop:sv('<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 19h20"/>'),bag:sv('<rect x="4" y="8" width="16" height="12" rx="1.5"/><path d="M9 8V5h6v3M4 13h16"/>'),key:sv('<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>'),pack:sv('<path d="M7 8a5 5 0 0110 0v12H7z"/><path d="M9 14h6v4H9zM10 3h4"/>'),hand:sv('<path d="M5 10h14l-1.5 10h-11z"/><path d="M9 10V7a3 3 0 016 0v3"/>')};
let step=0, answers=[];
function renderFinder(){
  const body=$('#finderBody'); $('#finderBar').style.width = (step/QUESTIONS.length*100)+'%';
  if(step < QUESTIONS.length){
    const Q=QUESTIONS[step];
    body.innerHTML = `<p class="q-step">Question ${step+1} of ${QUESTIONS.length}</p><h3 class="q-title">${Q.q}</h3>
      <div class="opts">${Q.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="ico">${ICON[o[0]]}</span><span><b>${o[1]}</b><small>${o[2]}</small></span></button>`).join('')}</div>`;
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
  ['No zippers. Ever.','Zippers are the first thing to fail on a bag. So we left them off. Straps and buckles don’t blow out halfway through a trip.'],
  ['Marine-grade polyester thread','Industrial thread built for life on the water, so rain, sweat and years of use don’t wear it down.'],
  ['Pigskin lining','Pigskin is one of the most durable linings there is. It won’t tear or fray like fabric, so the inside lasts as long as the outside.'],
  ['Custom stainless steel hardware','Stainless buckles and rivets instead of plastic clips or magnets. Nothing in here is designed to wear out.'],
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
let n=0; $$('[data-note]').forEach(el => { n++; const b=document.createElement('div'); b.className='note-badge'; b.innerHTML=`<b>${n}</b>${el.dataset.note.replace(/(\w)'(\w)/g,'$1’$2').replace(/'([^']*)'/g,'‘$1’')}`; el.appendChild(b); });
$('#notesToggle').addEventListener('click', e => { const on=document.body.classList.toggle('notes-on'); e.currentTarget.setAttribute('aria-pressed',on);
  e.currentTarget.innerHTML = `<span class="dot"></span> ${on?'Hide':'Show'} strategy notes`; });

// Typographic polish: keep the last two words of headings and key copy together (no orphans)
function noOrphan(el){ if(el.dataset.no) return; el.dataset.no=1; const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let last=null,n; while(n=w.nextNode()) if(n.data.trim()) last=n;
  if(!last) return; const t=last.data.replace(/\s+$/,''); const i=t.lastIndexOf(' '); if(i>0 && t.length-i<16) last.data=t.slice(0,i)+'\u00A0'+t.slice(i+1)+last.data.slice(t.length); }
const orphanSel='h2,h3:not(.card h3),h4,blockquote,.lead,.hero-sub,.story-copy p,.mission-copy p,.mlb-copy p,.gift-hero-copy p,.club p,.anatomy-detail p';
$$(orphanSel).forEach(noOrphan);
new MutationObserver(()=>$$('#finderBody h3,#finderBody p,#anatomyDetail h4,#anatomyDetail p').forEach(noOrphan)).observe(document.body,{childList:true,subtree:true});

// Season preview toggle
const TICK={xmas:'Leather Christmas stockings are back for the season',ever:'Gifts that outlive the wrapping paper'};
$$('.season-toggle button').forEach(b=>b.addEventListener('click',()=>{
  $$('.season-toggle button').forEach(x=>x.classList.toggle('on',x===b));
  document.body.classList.toggle('season-xmas',b.dataset.s==='xmas');
  $$('.ticker .hl').forEach(h=>h.textContent=TICK[b.dataset.s]);
  scrollTo({top:0,behavior:'smooth'});
}));
$$('.ticker .hl').forEach(h=>h.textContent=TICK.xmas);
