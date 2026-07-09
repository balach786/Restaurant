# 🚀 Quick Start Guide

## Run the Demo in 3 Steps

```bash
# 1. Install dependencies
cd resto-demo
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# Navigate to: http://localhost:5173
```

## First-Time Demo Walkthrough

### Step 1: Login (5 seconds)
- Click the **"🚀 Demo Login"** button
- No credentials needed!

### Step 2: Dashboard Overview (30 seconds)
- View KPI cards: Sales, Orders, Tables, Customers
- Notice the **Live Stock Snapshot** panel (always visible)
- Check the 7-day sales chart

### Step 3: Create an Order (2 minutes)
1. Click **"New Order"** in Quick Actions
2. Select **Table 1** from dropdown
3. Browse menu categories (Karahi, Curry, BBQ, etc.)
4. Add items to cart:
   - Click **Chicken Karahi** (PKR 1,800)
   - Click **Chicken Biryani** (PKR 450) - add 2x
   - Click **Fresh Lime Soda** (PKR 200) - add 2x
5. Review cart total: **PKR 3,100**
6. Click **"Send to Kitchen"**

### Step 4: Kitchen View (30 seconds)
1. Navigate to **"Kitchen"** in sidebar
2. See your order with status: **Pending**
3. Click **"▶ Start Preparing"** → Status: **Preparing**
4. Click **"✓ Mark Ready"** → Status: **Ready**
5. Click **"✓ Mark Served"** → **THIS IS THE MAGIC MOMENT!**

### Step 5: Watch Inventory Update (HERO FEATURE!)
1. Navigate to **"Dashboard"**
2. Look at **Live Stock Snapshot** panel
3. See the real-time deductions:
   - **Chicken**: Reduced by 900g (500g for Karahi + 2×200g for Biryani)
   - **Cooking Oil**: Reduced by 200ml (100ml + 2×50ml)
   - **Rice**: Reduced by 600g (2×300g for Biryani)
   - **Spices**: Reduced by 50g
   - **Tomatoes**: Reduced by 150g
4. Progress bars update instantly!

### Step 6: Check Inventory (1 minute)
1. Navigate to **"Inventory"**
2. See updated quantities
3. Notice **Low Stock** badges if any item fell below reorder level
4. Try the **Search** and **Filter** features
5. Click **"+ Add Item"** to add new inventory

### Step 7: View KOT (30 seconds)
1. Navigate to **"KOT"**
2. See professional kitchen order tickets
3. Note the order number, table, timestamp
4. Click **"Print"** (demo only)

### Step 8: Analytics (1 minute)
1. Navigate to **"Reports"**
2. View:
   - Weekly Revenue chart
   - Sales by Category pie chart
   - Orders by Hour line chart
   - Top Selling Dishes
3. See Inventory Health overview

### Step 9: Waste Log (30 seconds)
1. Navigate to **"Waste Log"**
2. Click **"+ Log Waste"**
3. Select a material (e.g., Tomatoes)
4. Enter quantity: 500
5. Select reason: **Spoiled**
6. Click **"Log Waste Entry"**
7. Watch inventory deduct automatically!

### Step 10: Tables (30 seconds)
1. Navigate to **"Tables"**
2. See Table 1 now marked as **Occupied** (yellow)
3. Click on an **Empty** table to start new order
4. Notice color-coded status system

## 🎯 Key Demo Highlights

### 1. Recipe-Based Stock Deduction
**This is your main selling point!**
- Show how marking an order "served" automatically deducts ingredients
- Explain the recipe mapping system
- Demonstrate real-time inventory updates

### 2. Live Stock Monitoring
- Stock Snapshot is always visible on Dashboard
- Color-coded status: Good (green), Low (amber), Critical (red)
- Progress bars show remaining percentage

### 3. Kitchen Workflow
- Professional KOT generation
- Status progression: Pending → Preparing → Ready → Served
- Real-time kitchen display

### 4. Comprehensive Analytics
- Beautiful charts and visualizations
- Business insights at a glance
- Top sellers and trends

### 5. Complete POS Experience
- Fast ordering interface
- Category filtering and search
- Cart management
- Bill generation

## 💡 Demo Tips

1. **Start with Dashboard** - Shows the complete overview
2. **Create a realistic order** - Use common Pakistani dishes
3. **Emphasize the "Mark Served" moment** - This is when inventory updates
4. **Show the before/after** - Compare stock levels before and after
5. **Use the Kitchen view** - Demonstrates workflow
6. **End with Reports** - Shows business value

## 🐛 Troubleshooting

### Port already in use?
```bash
npm run dev -- --port 3000
```

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors?
```bash
npx tsc --noEmit
```

## 📊 Sample Demo Script

> "Welcome to Spice Garden Restaurant Management System. Let me show you how it works..."
>
> "First, we log in with demo access - no authentication needed for this demo."
>
> "Here's our dashboard. You can see today's sales, orders, active tables, and most importantly - the Live Stock Snapshot on the right. This shows our key ingredients in real-time."
>
> "Let's create an order. I'll click on Table 1 and add some popular dishes - Chicken Karahi, two Chicken Biryanis, and two Lime Sodas. Total comes to PKR 3,100."
>
> "Now I'll send this to the kitchen. This generates a Kitchen Order Ticket automatically."
>
> "In the kitchen view, our staff can see the order, start preparing it, mark it ready, and finally mark it as served. Watch what happens when I click 'Mark Served'..."
>
> "**This is the magic!** The system automatically deducts ingredients based on the recipes. Let's go back to the dashboard and check the Live Stock Snapshot. See how Chicken dropped by 900g? Rice by 600g? This happens instantly!"
>
> "We can also check the full inventory page to see all stock levels, and the system will warn us when items fall below reorder levels."
>
> "Finally, our reports give us beautiful analytics - sales trends, top dishes, category breakdowns, and inventory health. All the insights you need to run your restaurant efficiently."

## 🎉 You're Ready!

The demo is fully functional and ready for client presentations. All features work with mock data, and the recipe-based stock deduction is the standout feature that will impress your clients.

Good luck with your demo! 🚀
