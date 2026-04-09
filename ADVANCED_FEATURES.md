# Advanced E-commerce Store - Complete Implementation

A production-grade e-commerce platform built with Next.js 15, TypeScript, Stripe, Prisma 6, PostgreSQL, and Zustand.

## 🚀 What's Included

### Database Schema (Advanced)
- **Categories**: Organize products by type with slugs and thumbnails
- **Products**: Multi-image gallery support, category relationships, inventory tracking
- **Users**: Role-based access control (CUSTOMER, ADMIN) with authentication
- **Addresses**: Shipping addresses associated with users and orders
- **Orders & OrderItems**: Complete order management with status tracking
- **Order Status Flow**: PENDING → PAID → SHIPPED → DELIVERED

### Frontend Features

#### 1. Advanced Product Catalog (`/catalog`)
- Category-based filtering
- Price range slider (configurable min/max)
- Smart sorting: Newest, Price (Low-High), Price (High-Low), Popular
- Responsive grid layout
- Category badges on product tiles
- Stock indicators

#### 2. Product Detail Pages (`/products-advanced/[slug]`)
- Multi-image gallery with thumbnail navigation
- Zoom on hover support
- Category breadcrumb navigation
- Inventory status display
- Shipping/returns info
- Zustand-based "Add to Cart" with instant feedback

#### 3. Advanced Shopping Cart (`/cart-advanced`)
- Client-side state management via Zustand (persisted to localStorage)
- Real-time cart updates (add, remove, quantity)
- Order summary with subtotal/shipping/tax
- Image thumbnails in cart
- Clear cart functionality
- Stripe Checkout integration

#### 4. Zustand Cart Store (`src/lib/zustandCart.ts`)
```typescript
useCart()
  .addItem()          // Add product with price
  .removeItem()       // Remove by productId
  .updateQuantity()   // Update quantity
  .total()            // Calculate subtotal
  .itemCount()        // Get total items
  .clearCart()        // Empty cart
```
✅ Persisted to localStorage automatically

### Admin Features

#### 1. Admin Dashboard (`/admin/dashboard`)
- **Real-time Analytics**:
  - Total Revenue (all non-cancelled orders)
  - Total Orders Count
  - Total Products in Catalog
  - Total Customers

- **Recent Orders Table**: Latest 10 orders with:
  - Order ID (last 8 chars)
  - Customer name & email
  - Item count
  - Total amount
  - Order date

#### 2. Product Management (`/admin/products`)
- Create new products with:
  - Name, slug, description
  - Primary image + gallery images array
  - Price (in cents)
  - Stock quantity
  - Category assignment
  - Active/inactive toggle

#### 3. Order Management (`/admin/orders`)
- View all orders by customer
- Update order status (PENDING → PAID → SHIPPED → DELIVERED → CANCELLED)
- Status buttons for quick updates
- Order details with items breakdown

### Payment Integration

#### Stripe Checkout Flow
1. Add items to Zustand cart
2. Click "Checkout with Stripe"
3. Create Order (PENDING status)
4. Generate Stripe Checkout Session
5. Redirect to Stripe's hosted checkout
6. Stripe webhook confirms payment → Order status: PAID

#### Webhook Handler (`/api/webhooks/stripe`)
- Listens for `checkout.session.completed`
- Updates order status to PAID
- Saves Stripe payment ID

### Authentication & Authorization
- JWT cookie-based sessions (7-day expiry)
- Role-based access control
- Admin routes protected with `isAdminRole()`
- Middleware on sensitive API endpoints
- Hash passwords with bcryptjs

## 📋 Setup Instructions

### 1. Install Dependencies
```bash
npm install
npm install zustand                    # Already done
```

### 2. Environment Variables
Copy `.env.example` to `.env`:
```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce?schema=public"
UPSTASH_REDIS_REST_URL="https://..."
UPSTASH_REDIS_REST_TOKEN="..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
APP_URL="http://localhost:3000"
JWT_SECRET="your-secret-key"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="Admin123!"
```

### 3. Database Setup (PostgreSQL Required)
```bash
# Generate Prisma client
npx prisma generate

# Run migrations (creates schema with Categories, Addresses, etc.)
npx prisma migrate dev --name init

# Seed with demo data (4 categories, 6 products, admin user)
npm run prisma:seed
```

### 4. Stripe Webhook (Local Development)
```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe  # macOS
# or https://stripe.com/docs/stripe-cli

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Copy webhook signing secret to STRIPE_WEBHOOK_SECRET
```

### 5. Start Development Server
```bash
npm run dev
# http://localhost:3000
```

## 🔗 Route Map

### Public Routes
- `/` - Home with Emotion Commerce Theater (Aura Lab)
- `/catalog` - Advanced product catalog with filters
- `/products/[slug]` - Original product detail
- `/products-advanced/[slug]` - Enhanced detail with gallery
- `/cart` - Classic cart (Redis-based)
- `/cart-advanced` - Advanced cart (Zustand-based)
- `/login` - Customer login
- `/register` - New customer signup
- `/orders` - Customer order history
- `/checkout/success` - Payment success page

### Protected Admin Routes
- `/admin` - Dashboard home
- `/admin/dashboard` - Analytics & stats
- `/admin/products` - Product CRUD
- `/admin/orders` - Order management

### API Routes
```
POST   /api/auth/register              Register new user
POST   /api/auth/login                 User login
POST   /api/auth/logout                User logout

GET    /api/products                   List all products
GET|POST|PUT /api/cart                 Cart operations
POST   /api/checkout                   Create Stripe session
GET    /api/orders                     User's orders

GET|POST /api/admin/products           Product management
GET|PATCH /api/admin/orders            Order management
POST   /api/webhooks/stripe            Stripe webhook handler
```

## 🛠️ Technology Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **State** | Zustand (client cart) + Redis (session cart) |
| **Backend** | Next.js Route Handlers, Node.js |
| **Database** | PostgreSQL + Prisma 6 ORM |
| **Authentication** | JWT cookies + bcryptjs |
| **Payments** | Stripe (Checkout Sessions + Webhooks) |
| **Styling** | Tailwind CSS + custom CSS |
| **Validation** | Zod schemas |

## 📊 Database Models

### Users
- id, email, passwordHash, name, role (CUSTOMER/ADMIN)
- relationships: orders[], addresses[]

### Categories
- id, name (unique), slug (unique), description, thumbnail
- relationships: products[]

### Products
- id, name, slug (unique), description, imageUrl, images[], price, stock, categoryId, isActive
- relationships: category, orderItems[]

### Addresses
- id, userId, name, street, city, state, zip, country, isDefault
- relationships: user, orders[]

### Orders
- id, userId, addressId, status, subtotal, shipping, tax, total, stripePaymentId
- relationships: user, address, items[]

### OrderItems
- id, orderId, productId, quantity, unitPrice
- relationships: order, product

## 🎯 Key Features

✅ **Multi-image product galleries**  
✅ **Category-based filtering**  
✅ **Price range sliders**  
✅ **Client-side cart (Zustand + localStorage)**  
✅ **Server-side cart (Redis + cookies)**  
✅ **Stripe Checkout Sessions**  
✅ **Webhook payment confirmation**  
✅ **Admin analytics dashboard**  
✅ **Order status management**  
✅ **Address management**  
✅ **Role-based access control**  
✅ **JWT authentication**  
✅ **Responsive design**  
✅ **TypeScript throughout**  

## 🚦 Next Steps

1. **Connect PostgreSQL** - Set up local or cloud Postgres
2. **Run migrations** - `npx prisma migrate dev`
3. **Seed data** - `npm run prisma:seed` (creates admin + sample products)
4. **Configure Stripe** - Add your test keys and webhook
5. **Test workflow**: Register → Browse → Add to Cart → Checkout → Webhook confirms
6. **Deploy**: Vercel, AWS, or your preferred platform

## 💳 Testing Stripe Locally

Use these test card numbers:
- **Success**: 4242 4242 4242 4242
- **Decline**: 4000 0000 0000 0002
- **3D Secure**: 4000 2500 0000 3155

Any future expiry date and any 3-digit CVC.

## 📝 Notes

- Zustand cart is client-only (persists via localStorage)
- Redis cart is for session management (7-day expiry)
- Orders created as PENDING, updated to PAID by webhook
- Product images support array for gallery
- Categories are optional (null allowed on products)
- Addresses are optional (null addressId on orders)

---

**Build:** ✅ Passing  
**Database:** Ready to migrate  
**Stripe Integration:** Complete  
**Admin Dashboard:** Live  
**Cart Systems:** Dual (Zustand + Redis)
