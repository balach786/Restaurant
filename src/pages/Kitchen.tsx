import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { ChefHat, Clock, CheckCircle2, PlayCircle, AlertCircle } from "lucide-react"
import { format } from "date-fns"
import { formatPKR } from "../lib/utils"
import { motion } from "framer-motion"

const statusFlow = ["pending", "preparing", "ready", "served"] as const
const statusConfig = {
  pending: { label: "Pending", color: "bg-amber-100 border-amber-300", icon: Clock, textColor: "text-amber-800" },
  preparing: { label: "Preparing", color: "bg-blue-100 border-blue-300", icon: PlayCircle, textColor: "text-blue-800" },
  ready: { label: "Ready", color: "bg-emerald-100 border-emerald-300", icon: CheckCircle2, textColor: "text-emerald-800" },
  served: { label: "Served", color: "bg-gray-100 border-gray-300", icon: CheckCircle2, textColor: "text-gray-600" },
}

export default function Kitchen() {
  const { orders, updateOrderStatus, markOrderServed } = useApp()
  
  const activeOrders = orders.filter(o => o.status !== "served")
  const demoOrders = activeOrders.length === 0 ? [
    { id: "ORD-KOT1", tableNumber: 3, status: "pending" as const, createdAt: new Date().toISOString(), total: 2850, items: [
      { menuItemId: "m1", name: "Chicken Karahi", price: 1800, quantity: 1 },
      { menuItemId: "m5", name: "Chicken Biryani", price: 450, quantity: 2 },
      { menuItemId: "m21", name: "Fresh Lime Soda", price: 200, quantity: 1 },
    ]},
    { id: "ORD-KOT2", tableNumber: 6, status: "preparing" as const, createdAt: new Date().toISOString(), total: 4200, items: [
      { menuItemId: "m2", name: "Mutton Karahi", price: 2800, quantity: 1 },
      { menuItemId: "m9", name: "Chicken Tikka", price: 850, quantity: 1 },
      { menuItemId: "m23", name: "Cappuccino", price: 350, quantity: 1 },
    ]},
    { id: "ORD-KOT3", tableNumber: 7, status: "ready" as const, createdAt: new Date().toISOString(), total: 1800, items: [
      { menuItemId: "m13", name: "Zinger Burger", price: 650, quantity: 2 },
      { menuItemId: "m15", name: "Loaded Fries", price: 450, quantity: 1 },
    ]},
  ] : activeOrders

  const handleAdvanceStatus = (orderId: string, currentStatus: string) => {
    const idx = statusFlow.indexOf(currentStatus as any)
    if (idx < statusFlow.length - 1) {
      const nextStatus = statusFlow[idx + 1]
      if (nextStatus === "served") {
        markOrderServed(orderId)
      } else {
        updateOrderStatus(orderId, nextStatus)
      }
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <ChefHat className="w-8 h-8" />
          Kitchen Display
        </h1>
        <p className="text-gray-600 mt-1">Manage kitchen order tickets in real-time</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statusFlow.map(status => {
          const config = statusConfig[status]
          const count = demoOrders.filter(o => o.status === status).length
          return (
            <Card key={status} className={`border-2 ${config.color}`}>
              <CardContent className="p-4 flex items-center gap-3">
                <config.icon className={`w-8 h-8 ${config.textColor}`} />
                <div>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className={`text-xs ${config.textColor}`}>{config.label}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {demoOrders.map((order, i) => {
          const config = statusConfig[order.status]
          const Icon = config.icon
          const nextIdx = statusFlow.indexOf(order.status) + 1
          const nextStatus = nextIdx < statusFlow.length ? statusFlow[nextIdx] : null

          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={`border-2 ${config.color} overflow-hidden`}>
                <CardHeader className={`${config.color} pb-3`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{order.id}</CardTitle>
                      <p className="text-sm text-gray-600">Table {order.tableNumber}</p>
                    </div>
                    <Badge variant={
                      order.status === "pending" ? "warning" :
                      order.status === "preparing" ? "info" :
                      order.status === "ready" ? "success" : "secondary"
                    }>
                      <Icon className="w-3 h-3 mr-1" />
                      {config.label}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {format(new Date(order.createdAt), "h:mm a")}
                  </p>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-2 mb-4">
                    {order.items.map((item, j) => (
                      <div key={j} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">{item.quantity}×</Badge>
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t">
                    <span className="font-bold text-sm">{formatPKR(order.total)}</span>
                    {nextStatus && (
                      <Button
                        size="sm"
                        onClick={() => handleAdvanceStatus(order.id, order.status)}
                        variant={nextStatus === "served" ? "success" : "default"}
                      >
                        {nextStatus === "preparing" ? "▶ Start Preparing" :
                         nextStatus === "ready" ? "✓ Mark Ready" :
                         "✓ Mark Served"}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {demoOrders.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center text-gray-400">
            <ChefHat className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No active orders</p>
            <p className="text-sm">Orders will appear here when sent from the POS</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
