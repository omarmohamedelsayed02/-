const PKG = { stay: 0, transport: 1200, vip: 3500 };

async function loadTrip(){
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get('id')||'0',10);
  const trips = await (await fetch('trips.json')).json();
  return trips.find(t=> t.id===id) || trips[0];
}
function extrasCost(key){ return ({ziyarat:500,zamzam:200,private:800,insurance:300})[key]||0; }

function calc(basePrice){
  const people = parseInt(document.getElementById('people').value||'1',10);
  const pkg = document.getElementById('package').value;
  let total = basePrice * people + PKG[pkg]*people;
  document.querySelectorAll('input[name="extras"]:checked').forEach(ch=> total += extrasCost(ch.value)*people);
  document.getElementById('price').textContent = total.toLocaleString() + ' ج';
}

async function init(){
  const t = await loadTrip();
  const box = document.getElementById('tripSummary');
  box.innerHTML = `
    <img src="img/${t.img}" class="w-28 h-24 object-cover rounded-xl">
    <div>
      <div class="font-bold">${t.title}</div>
      <div class="text-sm opacity-80">${t.city} — فندق ${t.stars}★ — ${t.duration} يوم</div>
      <div class="text-sm">السعر للفرد: <span class="text-cyan-300 font-bold">${t.price.toLocaleString()} ج</span></div>
    </div>`;
  calc(t.price);

  ['people','package'].forEach(id=> document.getElementById(id).addEventListener('input', ()=>calc(t.price)));
  document.querySelectorAll('input[name="extras"]').forEach(ch=> ch.addEventListener('change', ()=>calc(t.price)));

  document.getElementById('bookingForm').addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const summary = Object.fromEntries(fd.entries());
    summary.extras = fd.getAll('extras');
    summary.trip = t;
    summary.total = document.getElementById('price').textContent;
    sessionStorage.setItem('booking-summary', JSON.stringify(summary, null, 2));
    location.href = 'success.html';
  });
}
document.addEventListener('DOMContentLoaded', init);
