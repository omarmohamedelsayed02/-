# 🚀 Quick Start Guide - Shopping Cart

## Open the Cart Page

Simply open `cart.html` in your browser:

```bash
# Option 1: Direct file
open cart.html

# Option 2: With a local server (recommended)
python3 -m http.server 8000
# Then visit: http://localhost:8000/cart.html
```

## Test the Cart Functionality

### 1. Add Items to Cart
- Open `index.html` or `trips.html`
- Click the **cart icon** (🛒) on any trip card
- See the notification: "تمت إضافة الرحلة إلى السلة ✓"
- Notice the cart badge in header updates

### 2. View Cart
- Click the cart icon in the header
- Or navigate directly to `cart.html`
- See all your added trips

### 3. Manage Quantities
- Click **+** to increase quantity
- Click **-** to decrease quantity
- Watch prices update in real-time

### 4. Remove Items
- Click the **X** button on any item
- Confirm the removal
- Item disappears instantly

### 5. Clear Cart
- Click "إفراغ السلة" button
- Confirm to empty entire cart

### 6. Checkout
- Click "إتمام الحجز" button
- Redirects to booking page

## Features to Test

### ✅ Responsive Design
- Resize browser window
- Test on mobile (< 640px)
- Test on tablet (640-1024px)
- Test on desktop (> 1024px)

### ✅ Dynamic Calculations
- Add multiple items
- Change quantities
- Watch totals update:
  - Subtotal
  - Service Fee (500 ج)
  - Tax (10%)
  - Total

### ✅ Persistence
- Add items to cart
- Close browser
- Reopen - cart items still there!

### ✅ Related Products
- View suggested trips
- Click "إضافة للسلة" to add them

### ✅ Empty State
- Remove all items
- See empty cart message
- Click "تصفح الرحلات" to browse

## File Structure

```
/vercel/sandbox/
├── cart.html              ← Main cart page
├── cart.js                ← Cart logic
├── app.js                 ← Updated with cart functions
├── index.html             ← Home page (with cart link)
├── trips.html             ← Trips page (with add to cart)
├── trips.json             ← Trip data
├── booking.html           ← Checkout page
├── CART_README.md         ← Full documentation
├── IMPLEMENTATION_SUMMARY.md ← What was built
└── QUICK_START.md         ← This file
```

## Key URLs

- **Home**: `index.html`
- **Trips**: `trips.html`
- **Cart**: `cart.html` ← **NEW!**
- **Booking**: `booking.html`

## Browser Console Commands

Test cart functions directly in console:

```javascript
// Get current cart
window.cartFunctions.getCart()

// Add a trip (need trip object)
window.cartFunctions.addToCart({
  id: 999,
  title: "Test Trip",
  city: "Mecca",
  stars: 5,
  duration: 7,
  price: 25000,
  img: "1.jpg"
}, 1)

// Remove item
window.cartFunctions.removeFromCart(999)

// Update quantity
window.cartFunctions.updateQuantity(1, 5)

// Clear cart
window.cartFunctions.clearCart()
```

## Troubleshooting

### Cart not showing items?
- Check browser console for errors
- Verify `trips.json` exists
- Clear localStorage: `localStorage.clear()`

### Styles not loading?
- Check internet connection (Tailwind CDN)
- Verify Font Awesome CDN
- Check browser console

### Images not showing?
- Verify `img/` folder exists
- Check image filenames in `trips.json`
- Images should be: 1.jpg, 2.jpg, etc.

## Quick Demo Flow

1. **Start**: Open `index.html`
2. **Browse**: Scroll to "عروض مختارة"
3. **Add**: Click cart icon on 2-3 trips
4. **View**: Click cart icon in header
5. **Manage**: Change quantities, remove items
6. **Checkout**: Click "إتمام الحجز"

## What's Dynamic?

✅ **Product Count**: Badge shows total items
✅ **Remove Product**: X button removes items
✅ **Checkout Price**: Real-time calculations
✅ **Quantities**: +/- buttons update instantly
✅ **Related Products**: Smart suggestions
✅ **Empty State**: Shows when cart is empty
✅ **Notifications**: Toast messages on actions
✅ **Persistence**: Saves to localStorage

## Theme Colors

- **Cyan**: `#22d3ee` (primary buttons, links)
- **Blue**: `#60a5fa` (gradients)
- **Purple**: `#a78bfa` (accents)
- **Dark**: `#0b1020` (background)
- **Slate**: `#1e293b` (cards)
- **White**: `#f8fafc` (text)

## Need Help?

Check these files:
- `CART_README.md` - Full documentation
- `IMPLEMENTATION_SUMMARY.md` - What was built
- Browser console - Error messages
- Network tab - API calls

## Enjoy! 🎉

Your shopping cart is now fully functional with:
- ✅ Responsive design
- ✅ Dynamic calculations
- ✅ Real-time updates
- ✅ Persistent storage
- ✅ Beautiful UI
- ✅ Arabic RTL support
