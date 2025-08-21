const $ = (s, root=document)=> root.querySelector(s);
$('#menuBtn')?.addEventListener('click', ()=> $('#mobileMenu').classList.toggle('hidden'));
$('#year') && ($('#year').textContent = new Date().getFullYear());

async function loadTrips(){ const r = await fetch('trips.json'); return r.json(); }

function tripCard(t){
  return `<div class="glass rounded-2xl overflow-hidden border border-white/10 hover:-translate-y-1 transition" data-aos="fade-up">
    <img src="img/${t.img}" alt="${t.title}" class="w-full h-44 object-cover">
    <div class="p-4">
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-bold text-lg">${t.title}</h3>
        <div class="text-sm opacity-80">⭐ ${t.rating}</div>
      </div>
      <div class="opacity-80">${t.city} • فندق ${t.stars}★ • ${t.duration} يوم</div>
      <div class="mt-1 text-cyan-300 font-bold">${t.price.toLocaleString()} ج</div>
      <div class="flex gap-2 mt-3">
        <a href="booking.html?id=${t.id}" class="ms-auto px-4 py-2 rounded-xl grad text-white text-sm font-bold">احجز الآن</a>
      </div>
    </div>
  </div>`;
}

async function initHome(){
  if(!document.getElementById('offersList')) return;
  const trips = await loadTrips();
  const offers = [...trips].sort((a,b)=> b.rating - a.rating).slice(0,6);
  document.getElementById('offersList').innerHTML = offers.map(tripCard).join('');

  document.getElementById('heroSearch')?.addEventListener('submit',(e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const params = new URLSearchParams(fd);
    location.href = 'trips.html?' + params.toString();
  });
}

function applyFilters(allTrips){
  const type = document.getElementById('type')?.value || 'all';
  const date = document.getElementById('date')?.value || '';
  const duration = document.getElementById('duration')?.value || 'all';
  const stars = document.getElementById('stars')?.value || 'all';
  const query = (document.getElementById('query')?.value || '').toLowerCase();

  return allTrips.filter(x=>{
    const okT = (type==='all') || (x.type===type);
    const okDate = (!date) || (x.date>=date);
    const okDur = (duration==='all') || (String(x.duration)===duration);
    const okStars = (stars==='all') || (String(x.stars)===stars);
    const okQ = !query || x.title.toLowerCase().includes(query) || x.city.toLowerCase().includes(query) || (x.hotel && x.hotel.toLowerCase().includes(query));
    return okT && okDate && okDur && okStars && okQ;
  });
}

async function initTripsPage(){
  const list = document.getElementById('tripsList');
  if(!list) return;
  const allTrips = await loadTrips();
  const params = new URLSearchParams(location.search);
  ['type','date','duration','stars'].forEach(k=>{ if(params.get(k) && document.getElementById(k)) document.getElementById(k).value = params.get(k); });

  const loadMore = document.getElementById('loadMore');
  let page = 1, perPage = 9;
  let FILTERED = applyFilters(allTrips);

  function render(){
    const slice = FILTERED.slice(0,page*perPage);
    list.innerHTML = slice.map(tripCard).join('');
    if(slice.length >= FILTERED.length) loadMore.classList.add('hidden'); else loadMore.classList.remove('hidden');
  }

  function onChange(){ FILTERED = applyFilters(allTrips); page=1; render(); }

  ['type','date','duration','stars','query'].forEach(id=> document.getElementById(id)?.addEventListener(id==='query'?'input':'change', onChange));
  document.getElementById('reset')?.addEventListener('click', ()=>{
    ['type','date','duration','stars','query'].forEach(id=> { const el=document.getElementById(id); if(!el) return; if(id==='date'||id==='query') el.value=''; else el.value='all'; });
    onChange();
  });
  loadMore?.addEventListener('click', ()=>{ page++; render(); });
  render();
}

document.addEventListener('DOMContentLoaded', ()=>{ initHome(); initTripsPage(); });
