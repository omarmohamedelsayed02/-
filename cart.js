// Cart Management System
const CART_KEY = 'umrah_cart';
const SERVICE_FEE = 500; // Fixed service fee
const TAX_RATE = 0.1; // 10% tax

// Get cart from localStorage
function getCart() {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (e) {
    console.error('Error loading cart:', e);
    return [];
  }
}

// Save cart to localStorage
function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.error('Error saving cart:', e);
  }
}

// Add item to cart (called from trips page)
function addToCart(trip, quantity = 1) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === trip.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: trip.id,
      title: trip.title,
      city: trip.city,
      stars: trip.stars,
      duration: trip.duration,
      price: trip.price,
      img: trip.img,
      quantity: quantity
    });
  }
  
  saveCart(cart);
  return cart;
}

// Remove item from cart
function removeFromCart(itemId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== itemId);
  saveCart(cart);
  return cart;
}

// Update item quantity
function updateQuantity(itemId, newQuantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === itemId);
  
  if (item && newQuantity > 0) {
    item.quantity = newQuantity;
    saveCart(cart);
  }
  
  return cart;
}

// Clear entire cart
function clearCart() {
  localStorage.removeItem(CART_KEY);
  return [];
}

// Calculate totals
function calculateTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = cart.length > 0 ? SERVICE_FEE : 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + serviceFee + tax;
  
  return {
    subtotal,
    serviceFee,
    tax,
    total
  };
}

// Format number as currency
function formatCurrency(amount) {
  return amount.toLocaleString('ar-EG') + ' ج';
}

// Render cart item
function renderCartItem(item) {
  return `
    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-white/5 hover:border-white/10 transition animate-slide-in relative">
      <!-- Remove Button -->
      <button 
        onclick="handleRemoveItem(${item.id})" 
        class="absolute top-2 left-2 sm:top-4 sm:left-4 text-slate-400 hover:text-red-400 transition p-1 rounded-full hover:bg-red-500/10"
        title="إزالة من السلة"
      >
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>
      
      <!-- Product Image & Details -->
      <div class="flex items-center gap-4 flex-1 w-full sm:w-auto">
        <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-slate-700/50">
          <img 
            src="img/${item.img}" 
            alt="${item.title}" 
            class="w-full h-full object-cover"
            onerror="this.src='img/1.jpg'"
          />
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-base sm:text-lg mb-1 truncate">${item.title}</h3>
          <p class="text-sm opacity-70 mb-1">${item.city} • فندق ${item.stars}★ • ${item.duration} يوم</p>
          <p class="text-cyan-300 font-semibold">${formatCurrency(item.price)} / شخص</p>
        </div>
      </div>
      
      <!-- Quantity Control -->
      <div class="flex items-center gap-3 sm:mx-4">
        <button 
          onclick="handleUpdateQuantity(${item.id}, ${item.quantity - 1})" 
          class="qty-btn w-8 h-8 flex items-center justify-center border border-white/20 rounded-lg hover:bg-cyan-500/10 transition font-bold"
          ${item.quantity <= 1 ? 'disabled' : ''}
        >
          <i class="fa-solid fa-minus text-sm"></i>
        </button>
        <span class="w-12 text-center font-semibold text-lg">${item.quantity}</span>
        <button 
          onclick="handleUpdateQuantity(${item.id}, ${item.quantity + 1})" 
          class="qty-btn w-8 h-8 flex items-center justify-center border border-white/20 rounded-lg hover:bg-cyan-500/10 transition font-bold"
        >
          <i class="fa-solid fa-plus text-sm"></i>
        </button>
      </div>
      
      <!-- Total Price -->
      <div class="flex flex-col items-end w-full sm:w-auto sm:min-w-[120px] mt-2 sm:mt-0">
        <span class="text-xs opacity-60 mb-1">الإجمالي</span>
        <span class="font-bold text-lg sm:text-xl text-cyan-300">
          ${formatCurrency(item.price * item.quantity)}
        </span>
      </div>
    </div>
  `;
}

// Render related product
function renderRelatedProduct(trip) {
  return `
    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-white/5 hover:border-cyan-500/30 transition">
      <div class="flex items-center gap-4 flex-1 w-full sm:w-auto">
        <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-slate-700/50">
          <img 
            src="img/${trip.img}" 
            alt="${trip.title}" 
            class="w-full h-full object-cover"
            onerror="this.src='img/1.jpg'"
          />
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="font-semibold text-base mb-1 truncate">${trip.title}</h3>
          <p class="text-sm opacity-70 mb-1">${trip.city} • ${trip.duration} يوم</p>
          <p class="text-cyan-300 font-semibold">${formatCurrency(trip.price)}</p>
        </div>
      </div>
      <button 
        onclick="handleAddRelated(${trip.id})"
        class="w-full sm:w-auto px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold text-sm transition shadow-lg"
      >
        <i class="fa-solid fa-plus"></i> إضافة للسلة
      </button>
    </div>
  `;
}

// Update UI
function updateCartUI() {
  const cart = getCart();
  const cartItemsContainer = document.getElementById('cartItems');
  const emptyCartMessage = document.getElementById('emptyCart');
  const cartCount = document.getElementById('cartCount');
  const clearCartBtn = document.getElementById('clearCart');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  // Show/hide empty cart message
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    emptyCartMessage.classList.remove('hidden');
    clearCartBtn.classList.add('opacity-0', 'pointer-events-none');
    clearCartBtn.disabled = true;
    checkoutBtn.disabled = true;
  } else {
    emptyCartMessage.classList.add('hidden');
    cartItemsContainer.innerHTML = cart.map(renderCartItem).join('');
    clearCartBtn.classList.remove('opacity-0', 'pointer-events-none');
    clearCartBtn.disabled = false;
    checkoutBtn.disabled = false;
  }
  
  // Update totals
  const totals = calculateTotals(cart);
  document.getElementById('subtotal').textContent = formatCurrency(totals.subtotal);
  document.getElementById('serviceFee').textContent = formatCurrency(totals.serviceFee);
  document.getElementById('tax').textContent = formatCurrency(totals.tax);
  document.getElementById('total').textContent = formatCurrency(totals.total);
}

// Load related products
async function loadRelatedProducts() {
  try {
    const response = await fetch('trips.json');
    const allTrips = await response.json();
    const cart = getCart();
    const cartIds = cart.map(item => item.id);
    
    // Get trips not in cart, sorted by rating
    const related = allTrips
      .filter(trip => !cartIds.includes(trip.id))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
    
    const relatedContainer = document.getElementById('relatedProducts');
    
    if (related.length > 0) {
      relatedContainer.innerHTML = related.map(renderRelatedProduct).join('');
    } else {
      relatedContainer.innerHTML = `
        <p class="text-center opacity-70 py-6">
          لا توجد رحلات مقترحة حالياً
        </p>
      `;
    }
  } catch (e) {
    console.error('Error loading related products:', e);
  }
}

// Event Handlers
function handleRemoveItem(itemId) {
  if (confirm('هل تريد إزالة هذه الرحلة من السلة؟')) {
    removeFromCart(itemId);
    updateCartUI();
    loadRelatedProducts();
    
    // Show notification
    showNotification('تم إزالة الرحلة من السلة', 'success');
  }
}

function handleUpdateQuantity(itemId, newQuantity) {
  if (newQuantity > 0) {
    updateQuantity(itemId, newQuantity);
    updateCartUI();
  }
}

function handleClearCart() {
  if (confirm('هل تريد إفراغ السلة بالكامل؟')) {
    clearCart();
    updateCartUI();
    loadRelatedProducts();
    showNotification('تم إفراغ السلة', 'success');
  }
}

function handleAddRelated(tripId) {
  fetch('trips.json')
    .then(res => res.json())
    .then(trips => {
      const trip = trips.find(t => t.id === tripId);
      if (trip) {
        addToCart(trip, 1);
        updateCartUI();
        loadRelatedProducts();
        showNotification('تمت إضافة الرحلة إلى السلة', 'success');
      }
    })
    .catch(e => console.error('Error adding related product:', e));
}

function handleCheckout() {
  const cart = getCart();
  if (cart.length === 0) {
    showNotification('السلة فارغة', 'error');
    return;
  }
  
  // Save cart summary for checkout page
  const totals = calculateTotals(cart);
  sessionStorage.setItem('checkout_data', JSON.stringify({
    cart,
    totals,
    timestamp: new Date().toISOString()
  }));
  
  // Redirect to first item's booking page or create a checkout page
  if (cart.length === 1) {
    window.location.href = `booking.html?id=${cart[0].id}`;
  } else {
    // For multiple items, you might want to create a dedicated checkout page
    showNotification('جاري تحويلك لصفحة الدفع...', 'success');
    setTimeout(() => {
      window.location.href = `booking.html?id=${cart[0].id}`;
    }, 1000);
  }
}

// Show notification
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-2xl animate-slide-in ${
    type === 'success' ? 'bg-cyan-500' : 'bg-red-500'
  } text-white font-semibold`;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translate(-50%, -20px)';
    notification.style.transition = 'all 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2500);
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  loadRelatedProducts();
  
  // Setup event listeners
  document.getElementById('clearCart')?.addEventListener('click', handleClearCart);
  document.getElementById('checkoutBtn')?.addEventListener('click', handleCheckout);
});

// Export functions for use in other pages
window.cartFunctions = {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCart
};
