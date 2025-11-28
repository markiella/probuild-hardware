# 🔐 ProBuild Hardware - Authentication & Admin Guide

## Quick Start

### Demo Accounts

**Admin Account:**
- Email: `admin@probuild.com`
- Password: `admin123`
- Access: Full admin dashboard with all management features

**Customer Account:**
- Email: `customer@example.com`
- Password: `customer123`
- Access: Customer dashboard with order history

## Features Overview

### 🔑 Authentication System

#### Login (`/login`)
- Email and password authentication
- Automatic role-based redirection
- Admins → `/admin`
- Customers → `/dashboard`

#### Register (`/register`)
- Create new customer account
- Required fields: Name, Email, Phone, Password
- New users are automatically set as "customer" role
- Auto-login after registration

#### Protected Routes
- `/admin` - Admin only (requires admin role)
- `/dashboard` - Logged-in users only (customer role)
- Automatic redirect to `/login` if not authenticated

### 👨‍💼 Admin Dashboard (`/admin`)

#### Overview Tab
- Total products count
- Total orders count
- Total users count
- Total revenue calculation

#### Products Management
- **View Products**: Table view with all product details
- **Search**: Filter products by name or category
- **Edit**: Update product name, price, and stock
- **Delete**: Remove products from inventory
- **Add**: Create new products (UI ready, form to be completed)

#### Orders Management
- **View All Orders**: Complete order list
- **Update Status**: Change order status (pending/processing/completed/cancelled)
- **Order Details**: View customer info, items, and total price
- **Delete Orders**: Remove orders from system

#### Users Management
- **View All Users**: List of all registered users
- **User Details**: Name, email, phone, role
- **Delete Users**: Remove user accounts

#### Settings
- View and edit admin account information
- Account details display

### 👤 Customer Dashboard (`/dashboard`)

#### Overview Tab
- Personal information summary
- Order statistics (total, pending, completed)
- Quick actions (shop, cart)
- Recent orders display

#### My Orders Tab
- Complete order history
- Order details with items and prices
- Real-time status tracking
- Color-coded status indicators:
  - 🟡 Pending (Yellow)
  - 🔵 Processing (Blue)
  - 🟢 Completed (Green)
  - 🔴 Cancelled (Red)

#### Profile Tab
- View personal information
- Edit name and phone number
- Email cannot be changed (security)

## Technical Implementation

### Context Providers

#### AuthContext
- User authentication state
- Login/logout functions
- User registration
- Role checking (isAdmin, isCustomer)
- User management functions

#### OrderContext
- Order creation and storage
- Order status updates
- User-specific order retrieval
- Order deletion

#### CartContext
- Shopping cart state
- Add/remove items
- Quantity updates
- Total price calculation

### Data Persistence

All data is stored in `localStorage`:
- **user**: Current logged-in user
- **allUsers**: Complete user database
- **orders**: All orders in the system
- **cart**: Shopping cart items

### Protected Routes

```jsx
<ProtectedRoute> // Requires any logged-in user
  <CustomerDashboard />
</ProtectedRoute>

<ProtectedRoute adminOnly={true}> // Requires admin role
  <AdminDashboard />
</ProtectedRoute>
```

## User Flows

### Customer Flow
1. Browse products (no login required)
2. Add items to cart
3. Go to checkout
4. Login or Register (required for checkout)
5. Complete order form
6. Order is created and saved
7. View order in dashboard

### Admin Flow
1. Login with admin credentials
2. Access admin dashboard
3. Manage products/orders/users
4. Update order statuses
5. Monitor system metrics

## Order Status Workflow

```
Pending → Processing → Completed
   ↓
Cancelled (can be set at any time by admin)
```

## API Endpoints (LocalStorage)

### Authentication
- `login(email, password)` - Authenticate user
- `register(userData)` - Create new account
- `logout()` - Clear session
- `updateUser(data)` - Update user profile

### Orders
- `createOrder(orderData)` - Create new order
- `getAllOrders()` - Get all orders (admin)
- `getOrdersByUser(userId)` - Get user's orders
- `updateOrderStatus(orderId, status)` - Update order
- `deleteOrder(orderId)` - Remove order

### Users (Admin Only)
- `getAllUsers()` - Get all users
- `updateUserById(userId, data)` - Update user
- `deleteUser(userId)` - Remove user

## Security Notes

⚠️ **Important**: This is a demo authentication system for educational purposes.

- Passwords are stored in plain text (localStorage)
- No server-side validation
- No encryption
- Not suitable for production use

For production, implement:
- Backend API with proper authentication
- Password hashing (bcrypt)
- JWT tokens
- HTTPS
- CSRF protection
- Rate limiting

## Troubleshooting

### Clear All Data
If you need to reset the system:

```javascript
// Open browser console and run:
localStorage.clear();
location.reload();
```

This will:
- Log out all users
- Clear all orders
- Reset to demo accounts
- Empty shopping carts

### Add More Demo Users
Edit `src/context/AuthContext.jsx` and add to `DEMO_USERS` array.

### Change User Role
Access browser console:

```javascript
// Get current users
let users = JSON.parse(localStorage.getItem('allUsers'));

// Find and update user
users[0].role = 'admin'; // Change first user to admin

// Save back
localStorage.setItem('allUsers', JSON.stringify(users));

// Reload page
location.reload();
```

## Development Tips

### Adding New Features

**New Admin Tab:**
1. Add tab definition in `tabs` array
2. Create new tab component
3. Add to switch statement in render

**New Order Status:**
1. Update `statusColors` and `statusIcons`
2. Add option to status dropdown
3. Update color mapping

**New User Role:**
1. Update `AuthContext` role checking
2. Add role-specific routes
3. Update `ProtectedRoute` component

---

**Built for Graphics and Visual Computing**

For questions or issues, refer to the main README.md
