import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Users, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function Tables() {
  const { tables, updateTableStatus } = useApp()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<"all" | "empty" | "occupied" | "bill_requested">("all")

  const filteredTables = filter === "all" ? tables : tables.filter(t => t.status === filter)

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "empty":
        return { label: "Empty", color: "bg-emerald-500", badge: "success", icon: CheckCircle2 }
      case "occupied":
        return { label: "Occupied", color: "bg-amber-500", badge: "warning", icon: Clock }
      case "bill_requested":
        return { label: "Bill Requested", color: "bg-red-500", badge: "destructive", icon: AlertCircle }
      default:
        return { label: "Unknown", color: "bg-gray-500", badge: "secondary", icon: Users }
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Table Management</h1>
        <p className="text-gray-600 mt-1">Restaurant floor plan & table status</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tables.length}</p>
              <p className="text-xs text-gray-500">Total Tables</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tables.filter(t => t.status === "empty").length}</p>
              <p className="text-xs text-gray-500">Empty</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tables.filter(t => t.status === "occupied").length}</p>
              <p className="text-xs text-gray-500">Occupied</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tables.filter(t => t.status === "bill_requested").length}</p>
              <p className="text-xs text-gray-500">Bill Requested</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {["all", "empty", "occupied", "bill_requested"].map(f => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            onClick={() => setFilter(f as any)}
            size="sm"
          >
            {f === "all" ? "All Tables" : f.replace("_", " ").split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
          </Button>
        ))}
      </div>

      {/* Floor Plan */}
      <Card>
        <CardHeader>
          <CardTitle>Restaurant Floor</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredTables.map((table, i) => {
              const config = getStatusConfig(table.status)
              const Icon = config.icon
              return (
                <motion.div
                  key={table.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card
                    className={`cursor-pointer hover:shadow-lg transition-all duration-200 ${
                      table.status === "bill_requested" ? "animate-pulse-glow" : ""
                    }`}
                    onClick={() => navigate(`/order?table=${table.number}`)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className={`w-16 h-16 mx-auto rounded-full ${config.color} flex items-center justify-center mb-3 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="font-bold text-lg">Table {table.number}</p>
                      <p className="text-xs text-gray-500 mb-2">{table.capacity} seats</p>
                      <Badge variant={config.badge as any}>{config.label}</Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-emerald-500 rounded-full" />
              <span>Empty - Available for seating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-500 rounded-full" />
              <span>Occupied - Currently in use</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full" />
              <span>Bill Requested - Awaiting payment</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
