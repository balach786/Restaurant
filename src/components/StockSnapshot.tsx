import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { AlertTriangle, CheckCircle2, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"

const TRACKED_ITEMS = ["inv1", "inv2", "inv3", "inv4", "inv5"]

function getStatus(qty: number, reorder: number) {
  const pct = (qty / (reorder * 5)) * 100
  if (qty <= reorder) return { label: "Critical", color: "destructive", icon: AlertTriangle, bg: "bg-red-500" }
  if (pct < 40) return { label: "Low", color: "warning", icon: AlertCircle, bg: "bg-amber-500" }
  return { label: "Good", color: "success", icon: CheckCircle2, bg: "bg-emerald-500" }
}

function formatQty(qty: number, unit: string) {
  if (unit === "g" && qty >= 1000) return `${(qty / 1000).toFixed(1)} kg`
  if (unit === "ml" && qty >= 1000) return `${(qty / 1000).toFixed(1)} L`
  return `${qty} ${unit}`
}

export default function StockSnapshot({ compact = false }: { compact?: boolean }) {
  const { inventory } = useApp()
  const items = inventory.filter(i => TRACKED_ITEMS.includes(i.id))

  return (
    <Card className={compact ? "" : "border-orange-200 shadow-md"}>
      <CardHeader className={compact ? "pb-3 p-4" : "pb-3"}>
        <CardTitle className={`flex items-center gap-2 ${compact ? "text-base" : "text-lg"}`}>
          <span className="text-xl">📊</span>
          Live Stock Snapshot
          <span className="ml-auto flex items-center gap-1 text-xs text-emerald-600 font-normal">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Live
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className={compact ? "p-4 pt-0" : ""}>
        <div className="space-y-3">
          {items.map((item, i) => {
            const status = getStatus(item.quantity, item.reorderLevel)
            const pct = Math.min(100, (item.quantity / (item.reorderLevel * 5)) * 100)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="space-y-1.5"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-700">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{formatQty(item.quantity, item.unit)}</span>
                    <Badge variant={status.color as any} className="text-[10px] px-2">
                      {status.label}
                    </Badge>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                    className={`h-full rounded-full ${status.bg}`}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
