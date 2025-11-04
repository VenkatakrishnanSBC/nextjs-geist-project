# FoodExpress - Restaurant & Food Delivery Application

A modern, full-featured restaurant and food delivery application built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

### Customer Features
- Browse restaurants by cuisine type, rating, and delivery time
- View detailed restaurant menus with images and descriptions
- Add items to cart with quantity management
- Secure checkout process with payment information
- Real-time order tracking with status updates
- Order history and reordering capabilities
- User profile management with saved addresses
- Responsive design for mobile and desktop

### Restaurant Features
- Restaurant listing with detailed information
- Menu management with categories
- Real-time availability updates
- Ratings and reviews display
- Delivery time and fee information

### Admin Features
- Dashboard with key metrics and analytics
- Restaurant management (add, edit, delete)
- Order monitoring and management
- User management
- Revenue tracking

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **Data Fetching**: React Query

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd restaurant-food-delivery
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin dashboard
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout process
│   ├── orders/            # Order tracking
│   ├── profile/           # User profile
│   └── restaurant/        # Restaurant details
├── components/            # Reusable React components
│   ├── CartItem.tsx
│   ├── CheckoutForm.tsx
│   ├── MenuItemCard.tsx
│   ├── Navbar.tsx
│   ├── OrderCard.tsx
│   ├── RestaurantCard.tsx
│   └── ...
├── lib/                   # Utility functions and data
│   └── mock-data.ts      # Mock restaurant and menu data
├── store/                 # State management
│   └── cartStore.ts      # Shopping cart store
└── types/                 # TypeScript type definitions
    └── index.ts
```

## Key Pages

- `/` - Home page with restaurant listings
- `/restaurant/[id]` - Restaurant details and menu
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/orders` - Order history
- `/orders/[id]` - Order tracking details
- `/profile` - User profile management
- `/admin` - Admin dashboard

## Features in Detail

### Shopping Cart
- Add/remove items
- Quantity management
- Restaurant validation (prevents mixing orders from different restaurants)
- Real-time total calculation with tax and delivery fees
- Persistent state management

### Order Tracking
- Real-time order status updates
- Progress visualization
- Estimated delivery time
- Order details and history

### Checkout
- Multi-step form with validation
- Personal information collection
- Delivery address management
- Payment information (mock implementation)
- Order summary

### Admin Dashboard
- Statistics overview (orders, revenue, users)
- Restaurant management
- Recent orders monitoring
- Analytics by time period

## Customization

### Adding Real Backend
Currently, the app uses mock data. To integrate with a real backend:

1. Replace mock data in `src/lib/mock-data.ts` with API calls
2. Implement authentication system
3. Add database integration
4. Implement real payment processing
5. Add real-time order updates (WebSocket/SSE)

### Styling
The app uses Tailwind CSS. Colors can be customized in `tailwind.config.ts`:
- Primary colors are defined in the `primary` color palette
- Modify the theme to match your brand

## Future Enhancements

- User authentication (OAuth, JWT)
- Real-time notifications
- Payment gateway integration (Stripe, PayPal)
- Restaurant owner dashboard
- Delivery driver tracking
- Push notifications
- Advanced search and filters
- Reviews and ratings system
- Favorites and saved restaurants
- Promo codes and discounts
- Multi-language support
- Dark mode

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
