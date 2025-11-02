# Shopping Cart System - عمرة وحج

## Overview
A fully responsive and dynamic shopping cart system for the Umrah/Hajj booking platform with Arabic RTL support.

## Features

### ✨ Core Functionality
- **Dynamic Cart Management**: Add, remove, and update quantities in real-time
- **Persistent Storage**: Cart data saved in localStorage
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Real-time Calculations**: Automatic subtotal, tax, and total calculations
- **Product Counter**: Dynamic cart badge showing total items
- **Related Products**: Smart suggestions based on cart contents

### 🎨 Design Features
- **Theme Consistency**: Matches existing dark theme with cyan/blue accents
- **Glass Morphism**: Modern glassmorphic UI elements
- **Smooth Animations**: Slide-in effects and transitions
- **No Black Colors**: Uses slate-900 and dark blues instead
- **Arabic RTL**: Full right-to-left layout support

### 📱 Responsive Breakpoints
- **Mobile**: < 640px - Stacked layout, full-width elements
- **Tablet**: 640px - 1024px - Optimized spacing and layout
- **Desktop**: > 1024px - Two-column layout with sticky sidebar

## File Structure

```
/vercel/sandbox/
├── cart.html          # Main cart page
├── cart.js            # Cart logic and functionality
├── app.js             # Updated with cart integration
├── index.html         # Updated with cart link
├── trips.html         # Updated with cart button
└── trips.json         # Product data
```

## Key Functions

### cart.js
- `getCart()` - Retrieve cart from localStorage
- `saveCart(cart)` - Save cart to localStorage
- `addToCart(trip, quantity)` - Add item to cart
- `removeFromCart(itemId)` - Remove item from cart
- `updateQuantity(itemId, newQuantity)` - Update item quantity
- `clearCart()` - Empty entire cart
- `calculateTotals(cart)` - Calculate subtotal, tax, and total

### app.js
- `addTripToCart(tripId)` - Add trip from trips page
- `updateCartBadge()` - Update cart counter in header
- `showCartNotification(message)` - Show success notifications

## Pricing Structure

- **Subtotal**: Sum of all items (price × quantity)
- **Service Fee**: 500 ج (fixed, only if cart has items)
- **Tax**: 10% of subtotal
- **Total**: Subtotal + Service Fee + Tax

## Usage

### Adding Items to Cart
1. Browse trips on `trips.html` or `index.html`
2. Click the cart icon button on any trip card
3. Item is added with quantity 1 (or incremented if already in cart)
4. Success notification appears
5. Cart badge updates automatically

### Managing Cart
1. Navigate to `cart.html`
2. View all cart items with details
3. Adjust quantities using +/- buttons
4. Remove items using X button
5. Clear entire cart with "إفراغ السلة" button
6. View real-time price calculations

### Checkout
1. Click "إتمام الحجز" button
2. Redirects to booking page with cart data
3. Cart data saved in sessionStorage for checkout process

## Responsive Features

### Mobile (< 640px)
- Stacked cart items
- Full-width buttons
- Collapsible sections
- Touch-friendly controls

### Tablet (640px - 1024px)
- Optimized spacing
- Two-column grid for related products
- Improved readability

### Desktop (> 1024px)
- Three-column layout
- Sticky order summary sidebar
- Hover effects
- Larger images and text

## Color Scheme

- **Primary**: #22d3ee (Cyan)
- **Secondary**: #60a5fa (Blue)
- **Accent**: #a78bfa (Purple)
- **Background**: #0b1020 (Night) / #1e293b (Slate-800)
- **Text**: #f8fafc (Slate-50)
- **Borders**: rgba(255,255,255,0.1)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## LocalStorage Keys

- `umrah_cart` - Main cart data array
- `checkout_data` - Temporary checkout information

## Future Enhancements

- [ ] Wishlist functionality
- [ ] Cart expiration timer
- [ ] Promo code support
- [ ] Multi-currency support
- [ ] Save cart for later
- [ ] Share cart via link
- [ ] Cart recovery email

## Notes

- All prices in Egyptian Pounds (ج)
- Minimum quantity: 1
- No maximum quantity limit
- Cart persists across sessions
- Related products exclude items already in cart
