import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { useApp } from "../context/AppContext"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts"
import { salesData, menuItems } from "../data/mockData"
import { formatPKR } from "../lib/utils"
import { TrendingUp, DollarSign, ShoppingBag, Users } from "lucide-react"
import { motion } from "framer-motion"

const COLORS = ["#f97316", "#3b82f6", "#10b981", "#8b5cf6", "#ef4444", "#eab308"]

const categorySales = [
  { name: "Karahi", value: 42000 },
  { name: "Curry", value: 28000 },
  { name: "BBQ", value: 35000 },
  { name: "Fast Food", value: 22000 },
  { name: "Bakery", value: 15000 },
  { name: "Beverages", value: 18000 },
]

const hourlyData = [
  { hour: "12PM", orders: 8 },
  { hour: "1PM", orders: 15 },
  { hour: "2PM", orders: 12 },
  { hour: "3PM", orders: 6 },
  { hour: "4PM", orders: 4 },
  { hour: "5PM", orders: 8 },
  { hour: "6PM", orders: 14 },
  { hour: "7PM", orders: 22 },
  { hour: "8PM", orders: 28 },
  { hour: "9PM", orders: 25 },
  { hour: "10PM", orders: 18 },
  { hour: "11PM", orders: 10 },
]

const topDishes = [
  { name: "Chicken Karahi", orders: 32, revenue: 57600 },
  { name: "Chicken Biryani", orders: 45, revenue: 20250 },
  { name: "Zinger Burger", orders: 28, revenue: 18200 },
  { name: "Mutton Karahi", orders: 18, revenue: 50400 },
  { name: "Chicken Tikka", orders: 22, revenue: 18700 },
]

export default function Reports() {
  const { orders, inventory } = useApp()
  
  const totalRevenue = salesData.reduce((sum, d) => sum + d.sales, 0)
  const avgOrderValue = totalRevenue / 160
  const totalOrders = 160 + orders.length

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <TrendingUp className="w-8 h-8" />
          Reports & Analytics
        </h1>
        <p className="text-gray-600 mt-1">Comprehensive business insights</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Weekly Revenue</p>
                  <p className="text-2xl font-bold mt-1">{formatPKR(totalRevenue)}</p>
                </div>
                <DollarSign className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Orders</p>
                  <p className="text-2xl font-bold mt-1">{totalOrders}</p>
                </div>
                <ShoppingBag className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Avg. Order Value</p>
                  <p className="text-2xl font-bold mt-1">{formatPKR(Math.round(avgOrderValue))}</p>
                </div>
                <TrendingUp className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Inventory Items</p>
                  <p className="text-2xl font-bold mt-1">{inventory.length}</p>
                </div>
                <Users className="w-8 h-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(v) => `${v/1000}k`} />
                <Tooltip formatter={(value: number) => [formatPKR(value), "Sales"]} />
                <Bar dataKey="sales" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categorySales}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categorySales.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [formatPKR(value), "Revenue"]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Hourly Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Orders by Hour</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Dishes */}
        <Card>
          <CardHeader>
            <CardTitle>Top Selling Dishes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDishes.map((dish, i) => (
                <div key={dish.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-400 w-5">#{i + 1}</span>
                      <span className="font-medium">{dish.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-orange-600">{formatPKR(dish.revenue)}</span>
                      <span className="text-xs text-gray-500 ml-2">({dish.orders} orders)</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(dish.revenue / topDishes[0].revenue) * 100}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-orange-400 to-red-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Status */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Health Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <p className="text-2xl font-bold text-emerald-600">
                {inventory.filter(i => i.quantity > i.reorderLevel * 2).length}
              </p>
              <p className="text-sm text-gray-600">Well Stocked</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">
                {inventory.filter(i => i.quantity > i.reorderLevel && i.quantity <= i.reorderLevel * 2).length}
              </p>
              <p className="text-sm text-gray-600">Adequate</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-lg">
              <p className="text-2xl font-bold text-amber-600">
                {inventory.filter(i => i.quantity > i.reorderLevel * 0.5 && i.quantity <= i.reorderLevel).length}
              </p>
              <p className="text-sm text-gray-600">Low Stock</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">
                {inventory.filter(i => i.quantity <= i.reorderLevel * 0.5).length}
              </p>
              <p className="text-sm text-gray-600">Critical</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
