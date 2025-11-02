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
        <button onclick="addTripToCart(${t.id})" class="px-3 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white text-sm font-bold transition" title="إضافة للسلة">
          <i class="fa-solid fa-cart-plus"></i>
        </button>
        <a href="booking.html?id=${t.id}" class="flex-1 px-4 py-2 rounded-xl grad text-white text-sm font-bold text-center">احجز الآن</a>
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

// Add to cart functionality
async function addTripToCart(tripId) {
  try {
    const trips = await loadTrips();
    const trip = trips.find(t => t.id === tripId);
    if (!trip) return;
    
    // Get cart from localStorage
    const cartKey = 'umrah_cart';
    let cart = [];
    try {
      const stored = localStorage.getItem(cartKey);
      cart = stored ? JSON.parse(stored) : [];
    } catch (e) {
      cart = [];
    }
    
    // Check if item already exists
    const existingItem = cart.find(item => item.id === tripId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: trip.id,
        title: trip.title,
        city: trip.city,
        stars: trip.stars,
        duration: trip.duration,
        price: trip.price,
        img: trip.img,
        quantity: 1
      });
    }
    
    // Save to localStorage
    localStorage.setItem(cartKey, JSON.stringify(cart));
    
    // Show notification
    showCartNotification('تمت إضافة الرحلة إلى السلة ✓');
    updateCartBadge();
  } catch (e) {
    console.error('Error adding to cart:', e);
  }
}

// Show notification
function showCartNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-2xl bg-cyan-500 text-white font-semibold';
  notification.style.animation = 'slideIn 0.4s ease-out';
  notification.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translate(-50%, -20px)';
    notification.style.transition = 'all 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2500);
}

// Update cart badge in header
function updateCartBadge() {
  try {
    const cart = JSON.parse(localStorage.getItem('umrah_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Find or create cart badge
    let badge = document.getElementById('cartBadge');
    if (!badge && totalItems > 0) {
      // Add cart link to header if it doesn't exist
      const nav = document.querySelector('header nav') || document.querySelector('header .flex');
      if (nav) {
        const cartLink = document.createElement('a');
        cartLink.href = 'cart.html';
        cartLink.className = 'relative opacity-90 hover:opacity-100';
        cartLink.innerHTML = `
          <i class="fa-solid fa-cart-shopping text-xl"></i>
          <span id="cartBadge" class="absolute -top-2 -left-2 bg-cyan-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">${totalItems}</span>
        `;
        nav.appendChild(cartLink);
      }
    } else if (badge) {
      badge.textContent = totalItems;
      if (totalItems === 0) {
        badge.parentElement?.remove();
      }
    }
  } catch (e) {
    console.error('Error updating cart badge:', e);
  }
}

document.addEventListener('DOMContentLoaded', ()=>{ 
  initHome(); 
  initTripsPage(); 
  updateCartBadge();
});
