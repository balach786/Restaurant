# 🍽️ Spice Garden - Restaurant, Bakery & Cafe Management Demo

A premium-quality, fully-functional restaurant POS and management system built with React, TypeScript, and Tailwind CSS. This is a **frontend-only demonstration** with mock data and local state management.

![Restaurant POS](https://img.shields.io/badge/Status-Demo%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## ✨ Features

### 🔐 Login Screen
- Modern glassmorphism design
- Animated food illustrations
- Demo login (no authentication required)
- Restaurant branding

### 📊 Dashboard
- **KPI Cards**: Today's Sales (PKR), Orders, Active Tables, Customers
- **Live Stock Snapshot**: Real-time inventory monitoring for key ingredients
- **7-Day Sales Chart**: Visual trend analysis
- **Top Selling Dish**: Daily bestseller highlight
- **Recent Orders**: Quick overview of latest transactions
- **Quick Actions**: Fast navigation to key features

### 🪑 Table Management
- Interactive restaurant floor plan
- 10 tables with color-coded status:
  - 🟢 Empty (Available)
  - 🟡 Occupied (In use)
  - 🔴 Bill Requested (Awaiting payment)
- Click any table to start ordering
- Real-time status updates

### 🍽️ Order Screen (POS)
- **Menu Categories**: Karahi, Curry, BBQ, Fast Food, Bakery, Beverages
- **Search & Filter**: Find dishes instantly
- **Smart Cart**: Add, remove, adjust quantities
- **Order Actions**:
  - Send to Kitchen (generates KOT)
  - Mark Served (deducts inventory automatically!)
  - Generate Bill
- Real-time order total calculation

### 👨‍🍳 Kitchen Display
- Real-time kitchen order tickets
- Status workflow: Pending → Preparing → Ready → Served
- Color-coded priority system
- Quick status advancement buttons
- Order details with quantities

### 🧾 Kitchen Order Tickets (KOT)
- Professional ticket format
- Order number, table, timestamp
- Itemized list with quantities
- Print-ready layout
- Status badges

### 🎯 Recipe-Based Stock Deduction (HERO FEATURE!)
**This is the main demonstration highlight:**
- Each dish has a recipe mapping to ingredients
- When "Mark Served" is clicked:
  - System automatically deducts ingredients based on recipes
  - Live Stock Snapshot updates in real-time
  - Inventory levels decrease immediately
  - Low stock warnings appear automatically
- Example: Chicken Karahi deducts:
  - 500g Chicken
  - 100ml Cooking Oil
  - 20g Spices
  - 150g Tomatoes

### 📦 Inventory Management
- Complete CRUD operations
- Columns: Material, Quantity, Unit, Reorder Level, Category, Status
- **Low Stock Alerts**: Red badges and warning icons
- Search, filter by category, sort options
- Add/Edit/Delete items
- Visual status indicators

### 🗑️ Waste & Spoilage Log
- Track food waste and spoilage
- Log reasons: Spoiled, Burnt, Expired, Damaged, Overcooked, Other
- Automatic inventory deduction
- Waste history table
- Summary statistics

### 📈 Reports & Analytics
- **Weekly Revenue**: Total sales visualization
- **Sales by Category**: Pie chart breakdown
- **Orders by Hour**: Peak time analysis
- **Top Selling Dishes**: Revenue leaders
- **Inventory Health**: Stock status overview
- Beautiful charts powered by Recharts

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
cd resto-demo
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Tech Stack

- **React 18.3** - UI library
- **TypeScript 5.6** - Type safety
- **Tailwind CSS 3.4** - Utility-first styling
- **shadcn/ui** - Premium UI components
- **React Router 6** - Client-side routing
- **Recharts** - Data visualization
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **date-fns** - Date formatting
- **Vite** - Build tool

## 📁 Project Structure

```
resto-demo/
├── src/
│   ├── components/
│   │   ├── ui/          # Reusable UI components (Button, Card, Badge, etc.)
│   │   ├── Layout.tsx   # Main layout with sidebar
│   │   └── StockSnapshot.tsx  # Live inventory widget
│   ├── context/
│   │   └── AppContext.tsx  # Global state management
│   ├── data/
│   │   └── mockData.ts  # Mock menu, inventory, recipes, tables
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Tables.tsx
│   │   ├── Order.tsx
│   │   ├── Kitchen.tsx
│   │   ├── KOT.tsx
│   │   ├── Inventory.tsx
│   │   ├── Waste.tsx
│   │   └── Reports.tsx
│   ├── lib/
│   │   └── utils.ts     # Utility functions
│   ├── App.tsx          # Main app with routing
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 🎨 Design Highlights

- **Premium UI/UX**: Clean, modern interface with smooth animations
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **Glassmorphism**: Beautiful frosted glass effects on login
- **Color-Coded Status**: Intuitive visual indicators throughout
- **Real-time Updates**: Instant feedback on all actions
- **Professional Typography**: Inter font family
- **Gradient Accents**: Orange-to-red brand colors

## 🔥 Demo Flow

1. **Login**: Click "Demo Login" button (no credentials needed)
2. **Dashboard**: View KPIs, live stock, and sales chart
3. **Tables**: Click an empty table to start ordering
4. **Order**: Add menu items to cart, adjust quantities
5. **Send to Kitchen**: Creates KOT and marks table occupied
6. **Kitchen**: View order, advance status to "Ready" then "Served"
7. **Mark Served**: Watch inventory automatically deduct!
8. **Inventory**: See updated stock levels and low stock warnings
9. **Reports**: Analyze sales trends and top dishes

## 📝 Mock Data

The app comes pre-loaded with realistic Pakistani restaurant data:
- **24 Menu Items** across 6 categories
- **16 Inventory Items** (Chicken, Oil, Flour, Rice, Milk, etc.)
- **8 Recipe Mappings** for automatic stock deduction
- **10 Tables** with various capacities
- **Sample Orders** and waste logs

All prices are in **PKR (Pakistani Rupees)**.

## 🎯 Key Demonstration Points

1. **Recipe-Based Deduction**: Show how marking an order as "served" automatically reduces ingredient stock
2. **Live Stock Updates**: Watch the Stock Snapshot panel update in real-time
3. **Low Stock Alerts**: See warnings appear when ingredients fall below reorder levels
4. **Kitchen Workflow**: Demonstrate the order status progression
5. **Professional KOT**: Show the kitchen ticket format
6. **Analytics**: Present sales charts and business insights

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (Single column layout)
- **Tablet**: 768px - 1024px (2-column grids)
- **Desktop**: > 1024px (Full sidebar + multi-column layouts)

## 🎨 Customization

### Change Restaurant Name
Edit `src/components/Layout.tsx` and `src/pages/Login.tsx`

### Modify Menu Items
Edit `src/data/mockData.ts` - `menuItems` array

### Adjust Recipes
Edit `src/data/mockData.ts` - `recipes` array

### Change Theme Colors
Edit `tailwind.config.js` and `src/index.css` CSS variables

## 📄 License

This is a demonstration project. Feel free to use and modify for your own projects.

## 🙏 Credits

Built with modern web technologies and best practices for restaurant management systems.

---

**Built for live client demonstrations** 🚀
