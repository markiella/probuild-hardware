# ProBuild Hardware 🔨

A modern, visually striking e-commerce platform for a hardware store, built with React, Tailwind CSS, and Framer Motion.

![ProBuild Hardware](https://img.shields.io/badge/ProBuild-Hardware-fbbf24?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61dafb?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-38bdf8?style=for-the-badge&logo=tailwindcss)

## 🎨 Project Overview

ProBuild Hardware is a **Graphics and Visual Computing** project showcasing an e-commerce website for a hardware store located in Caraycaray, Naval, Biliran. The project emphasizes:

- **Visual Design Excellence**: Modern UI with hexagon shapes, angled sections, and smooth animations
- **User Experience**: Intuitive navigation, responsive design, and interactive elements
- **Graphics Computing**: Advanced CSS animations, transitions, and visual effects

## ✨ Features

### 🔐 Authentication System
- **Login & Register**: Secure user authentication
- **Role-based Access**: Separate admin and customer dashboards
- **Protected Routes**: Automatic redirection for unauthorized access
- **Demo Accounts**:
  - Admin: admin@probuild.com / admin123
  - Customer: customer@example.com / customer123

### 👨‍💼 Admin Dashboard
- **Overview**: Real-time statistics and metrics
- **Product Management**: Add, edit, delete products
- **Order Management**: Track and update order status
- **User Management**: View and manage all users
- **Settings**: Account configuration
- Full CRUD operations with instant updates

### 👤 Customer Dashboard
- **Overview**: Personal account summary
- **Order History**: View all past and current orders
- **Order Tracking**: Real-time order status updates
- **Profile Management**: Edit personal information
- Quick access to shopping features

### 🏠 Home Page
- Eye-catching hero banner with animated hexagon shapes
- Category highlights with hover effects
- Featured products showcase
- 10% discount promotional sections
- Smooth scroll animations

### 🛍️ Shop Page
- Grid and list view modes
- Real-time product filtering by category
- Search functionality
- Responsive product cards with hover effects
- Add to cart functionality

### 📦 Product Details Page
- Large product image display
- Detailed specifications
- Stock status indicator
- Quantity selector
- Related products section
- Smooth animations on user interactions

### 🛒 Cart & Checkout
- Shopping cart with item management
- Quantity adjustments
- Order summary with price calculations
- Checkout form with validation
- Order confirmation animation
- **Order Creation**: Orders saved to user account

### 📞 Contact & About Page
- Contact information cards
- Interactive contact form
- Map integration placeholder
- Company statistics
- Mission and vision statements

### 🎯 Reusable Components
- **Header**: Fixed navigation with cart counter and user menu
- **Footer**: Links, contact info, and social media
- **ProductCard**: Reusable product display component
- **ProtectedRoute**: Authentication guard for secure pages

## 🎨 Design Features

### Color Scheme
- **Primary**: Yellow (#fbbf24)
- **Secondary**: Black (#000000)
- **Background**: White and Gray tones

### Typography
- **Font Family**: Poppins (Bold, Clean, Modern)
- **Font Weights**: 300-900 for visual hierarchy

### Visual Elements
- Hexagon shapes using CSS clip-path
- Diagonal section divisions
- Smooth hover effects and transitions
- Animated backgrounds
- Floating animations
- Shimmer effects

### Animations (Framer Motion)
- Page transitions
- Staggered children animations
- Hover and tap animations
- Layout animations
- Scale and rotate effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Your Browser**
   - Navigate to `http://localhost:3000`
   - The application will automatically open

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
probuild-hardware/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation with auth & cart
│   │   ├── Footer.jsx          # Footer with links and info
│   │   ├── ProductCard.jsx     # Reusable product card
│   │   └── ProtectedRoute.jsx # Authentication guard
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── Shop.jsx            # Products listing
│   │   ├── ProductDetails.jsx # Individual product page
│   │   ├── Cart.jsx            # Shopping cart & checkout
│   │   ├── Contact.jsx         # Contact & About page
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── AdminDashboard.jsx # Admin control panel
│   │   └── CustomerDashboard.jsx # Customer account page
│   ├── context/
│   │   ├── CartContext.jsx    # Shopping cart state
│   │   ├── AuthContext.jsx    # Authentication state
│   │   └── OrderContext.jsx   # Order management state
│   ├── data/
│   │   └── products.js        # Sample product data
│   ├── App.jsx                # Main app with routes
│   ├── main.jsx               # Entry point with providers
│   └── index.css              # Global styles & utilities
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── README.md                  # Project documentation
```

## 🛠️ Technologies Used

### Core
- **React** - UI library for building components
- **Vite** - Fast build tool and dev server
- **React Router DOM** - Client-side routing

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Custom CSS** - Hexagon shapes, animations

### Animations
- **Framer Motion** - Production-ready animation library

### Icons
- **Lucide React** - Beautiful, consistent icon set

### State Management
- **React Context API** - Global state management
  - CartContext - Shopping cart state
  - AuthContext - User authentication state
  - OrderContext - Order management state

## 🎓 Graphics & Visual Computing Concepts

This project demonstrates various graphics and visual computing principles:

1. **Geometric Transformations**
   - Hexagon shapes using polygon clip-paths
   - Rotation and scaling animations
   - Translation effects

2. **Color Theory**
   - Complementary color scheme (Yellow/Black)
   - Gradients for depth
   - Color psychology in CTAs

3. **Animation Principles**
   - Easing functions for natural motion
   - Staggered animations for hierarchy
   - Hover states for interactivity

4. **Layout Design**
   - Grid systems for organization
   - Whitespace for clarity
   - Responsive breakpoints

5. **Visual Hierarchy**
   - Typography scales
   - Size and weight variations
   - Color contrast

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1280px and up

## 🎯 Key Features for Presentation

1. **Visual Excellence**: Modern design with hexagons and geometric shapes
2. **Smooth Animations**: Framer Motion for professional transitions
3. **User Experience**: Intuitive navigation and interactions
4. **Role-Based Access**: Separate admin and customer dashboards
5. **Full Authentication**: Login, register, and protected routes
6. **Admin Panel**: Complete product, order, and user management
7. **Order System**: End-to-end order creation and tracking
8. **Functional Cart**: Full shopping cart with localStorage persistence
9. **Product Management**: Filtering, searching, and categorization
10. **Form Validation**: Contact and checkout forms with validation
11. **Responsive**: Works seamlessly on all devices
12. **Data Persistence**: LocalStorage for cart, auth, and orders

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#fbbf24', // Change primary color
  secondary: '#000000', // Change secondary color
}
```

### Adding Products
Edit `src/data/products.js` to add or modify products.

### Modifying Animations
Adjust Framer Motion properties in component files.

## 📝 Notes

- The project uses sample product images from Unsplash
- All data persists in localStorage (cart, auth, orders, users)
- Demo authentication system (no backend required)
- Map integration is a placeholder (can be replaced with Google Maps)
- Admin can manage products, orders, and users in real-time
- Orders are automatically linked to user accounts

## 🎓 Educational Purpose

This project was created for **Graphics and Visual Computing** coursework to demonstrate:
- Frontend development skills
- UI/UX design principles
- Animation and interaction design
- Responsive web development
- Modern React patterns

## 👨‍💻 Development

- **Author**: Your Name
- **Course**: Graphics and Visual Computing
- **Institution**: Your School
- **Year**: 2024

## 📄 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- React Team for the amazing framework
- Tailwind CSS for the utility-first approach
- Framer Motion for smooth animations
- Lucide for beautiful icons
- Unsplash for placeholder images

---

**Built with ❤️ for Graphics and Visual Computing**

🔨 ProBuild Hardware - Your One-Stop Hardware Supplies
