import { useNavigate } from "react-router-dom"
import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import StockSnapshot from "../components/StockSnapshot"
import {
  DollarSign, ShoppingBag, Users, Coffee, TrendingUp,
  UtensilsCrossed, Grid3x3, ChefHat, Package, BarChart3, Clock
} from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { salesData, menuItems } from "../data/mockData"
import { formatPKR } from "../lib/utils"
import { motion } from "framer-motion"
import { format } from "date-fns"

export default function Dashboard() {
  const { orders, tables } = useApp()
  const navigate = useNavigate()

  const todaySales = orders.reduce((sum, o) => sum + o.total, 0) + 85400
  const todayOrders = orders.length + 24
  const activeTables = tables.filter(t => t.status !== "empty").length
  const todayCustomers = todayOrders * 2.3

  const topDish = menuItems[0] // Chicken Karahi as demo

  const quickActions = [
    { label: "New Order", icon: UtensilsCrossed, to: "/order", color: "from-orange-400 to-red-500" },
    { label: "Tables", icon: Grid3x3, to: "/tables", color: "from-blue-400 to-indigo-500" },
    { label: "Kitchen", icon: ChefHat, to: "/kitchen", color: "from-emerald-400 to-teal-500" },
    { label: "Inventory", icon: Package, to: "/inventory", color: "from-purple-400 to-pink-500" },
    { label: "Reports", icon: BarChart3, to: "/reports", color: "from-amber-400 to-orange-500" },
  ]

  const recentOrders = orders.slice(0, 5).length > 0
    ? orders.slice(0, 5)
    : [
        { id: "ORD-DEMO1", tableNumber: 3, status: "preparing" as const, total: 2850, createdAt: new Date().toISOString(), items: [] },
        { id: "ORD-DEMO2", tableNumber: 6, status: "ready" as const, total: 4200, createdAt: new Date().toISOString(), items: [] },
        { id: "ORD-DEMO3", tableNumber: 7, status: "served" as const, total: 1800, createdAt: new Date().toISOString(), items: [] },
      ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">{format(new Date(), "EEEE, MMMM d, yyyy")}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Today's Sales</p>
                  <p className="text-2xl font-bold text-gray-900">{formatPKR(todaySales)}</p>
                  <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> +12.5% from yesterday
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Today's Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{todayOrders}</p>
                  <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> +8 from yesterday
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="border-l-4 border-l-emerald-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Active Tables</p>
                  <p className="text-2xl font-bold text-gray-900">{activeTables} / {tables.length}</p>
                  <p className="text-xs text-gray-500 mt-1">{tables.length - activeTables} available</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Today's Customers</p>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(todayCustomers)}</p>
                  <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> Peak hour: 7-9 PM
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Chart */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sales Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">7-Day Sales Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" tickFormatter={(v) => `${v/1000}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                    formatter={(value: number) => [formatPKR(value), "Sales"]}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#f97316" fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map(order => (
                  <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        <ShoppingBag className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{order.id}</p>
                        <p className="text-xs text-gray-500">Table {order.tableNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">{formatPKR(order.total)}</p>
                      <Badge variant={
                        order.status === "pending" ? "warning" :
                        order.status === "preparing" ? "info" :
                        order.status === "ready" ? "success" : "secondary"
                      } className="text-[10px]">
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Stock Snapshot */}
          <StockSnapshot />

          {/* Top Selling Dish */}
          <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🏆</span>
                <p className="text-sm font-medium text-gray-700">Top Selling Today</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-5xl">{topDish.image}</div>
                <div>
                  <p className="font-bold text-lg text-gray-900">{topDish.name}</p>
                  <p className="text-sm text-gray-600">{formatPKR(topDish.price)}</p>
                  <p className="text-xs text-emerald-600 mt-1">32 orders today</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map(action => (
                  <Button
                    key={action.to}
                    onClick={() => navigate(action.to)}
                    variant="outline"
                    className="h-auto py-4 flex-col gap-2"
                  >
                    <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-lg flex items-center justify-center`}>
                      <action.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium">{action.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
