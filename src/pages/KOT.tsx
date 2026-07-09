import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { Printer, Receipt, Clock, Hash, Utensils } from "lucide-react"
import { format } from "date-fns"
import { formatPKR } from "../lib/utils"
import { motion } from "framer-motion"

export default function KOT() {
  const { orders, markOrderServed } = useApp()

  const displayOrders = orders.length > 0 ? orders : [
    {
      id: "ORD-KOT01",
      tableNumber: 3,
      status: "preparing" as const,
      createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
      total: 3100,
      items: [
        { menuItemId: "m1", name: "Chicken Karahi", price: 1800, quantity: 1 },
        { menuItemId: "m5", name: "Chicken Biryani", price: 450, quantity: 2 },
        { menuItemId: "m21", name: "Fresh Lime Soda", price: 200, quantity: 2 },
      ]
    },
    {
      id: "ORD-KOT02",
      tableNumber: 6,
      status: "pending" as const,
      createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
      total: 4200,
      items: [
        { menuItemId: "m2", name: "Mutton Karahi", price: 2800, quantity: 1 },
        { menuItemId: "m9", name: "Chicken Tikka", price: 850, quantity: 1 },
        { menuItemId: "m23", name: "Cappuccino", price: 350, quantity: 1 },
      ]
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <Receipt className="w-8 h-8" />
          Kitchen Order Tickets
        </h1>
        <p className="text-gray-600 mt-1">Professional KOT tickets for kitchen staff</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayOrders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="overflow-hidden shadow-lg">
              {/* KOT Header */}
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-5 h-5" />
                    <span className="font-bold text-lg">KOT</span>
                  </div>
                  <Badge variant={
                    order.status === "pending" ? "warning" :
                    order.status === "preparing" ? "info" :
                    order.status === "ready" ? "success" : "secondary"
                  }>
                    {order.status.toUpperCase()}
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-slate-400 text-xs">Order #</p>
                    <p className="font-mono font-bold">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Table</p>
                    <p className="font-bold text-lg">#{order.tableNumber}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Time</p>
                    <p className="font-bold">{format(new Date(order.createdAt), "h:mm a")}</p>
                  </div>
                </div>
              </div>

              {/* KOT Body */}
              <CardContent className="p-4">
                <div className="border-b-2 border-dashed border-gray-300 pb-3 mb-3">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-gray-500 border-b">
                        <th className="text-left pb-2">Item</th>
                        <th className="text-center pb-2">Qty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item, j) => (
                        <tr key={j} className="border-b border-gray-100">
                          <td className="py-2 text-sm font-medium">{item.name}</td>
                          <td className="py-2 text-center">
                            <span className="inline-flex items-center justify-center w-8 h-8 bg-orange-100 text-orange-700 rounded-full font-bold text-sm">
                              {item.quantity}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Total Items</p>
                    <p className="font-bold">{order.items.reduce((s, i) => s + i.quantity, 0)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Bill Amount</p>
                    <p className="font-bold text-lg text-orange-600">{formatPKR(order.total)}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Printer className="w-4 h-4 mr-1" />
                    Print
                  </Button>
                  {order.status !== "served" && (
                    <Button
                      variant="success"
                      size="sm"
                      className="flex-1"
                      onClick={() => markOrderServed(order.id)}
                    >
                      Mark Served
                    </Button>
                  )}
                </div>
              </CardContent>

              {/* KOT Footer */}
              <div className="bg-gray-50 p-3 text-center text-xs text-gray-500 border-t">
                <p>Spice Garden Restaurant • Karachi</p>
                <p className="mt-1">Printed: {format(new Date(), "MMM d, yyyy h:mm a")}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
