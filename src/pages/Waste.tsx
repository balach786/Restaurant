import { useState } from "react"
import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Badge } from "../components/ui/badge"
import { Trash2, Plus, AlertTriangle, Save, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const REASONS = ["Spoiled", "Burnt", "Expired", "Damaged", "Overcooked", "Other"]

export default function Waste() {
  const { wasteLogs, inventory, addWasteLog, deleteWasteLog } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    inventoryId: "",
    quantity: 0,
    unit: "g",
    reason: "Spoiled",
  })

  const handleSubmit = () => {
    const item = inventory.find(i => i.id === form.inventoryId)
    if (!item || !form.quantity) return
    addWasteLog({
      inventoryId: form.inventoryId,
      itemName: item.name,
      quantity: form.quantity,
      unit: item.unit,
      reason: form.reason,
    })
    setForm({ inventoryId: "", quantity: 0, unit: "g", reason: "Spoiled" })
    setShowForm(false)
  }

  const totalWaste = wasteLogs.reduce((sum, l) => sum + l.quantity, 0)
  const wasteByReason = REASONS.map(r => ({
    reason: r,
    count: wasteLogs.filter(l => l.reason === r).length,
    qty: wasteLogs.reduce((sum, l) => l.reason === r ? sum + l.quantity : sum, 0),
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Trash2 className="w-8 h-8" />
            Waste & Spoilage Log
          </h1>
          <p className="text-gray-600 mt-1">Track and manage food waste</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4" />
          Log Waste
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{wasteLogs.length}</p>
              <p className="text-xs text-gray-500">Total Entries</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalWaste.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Total Waste (units)</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{wasteByReason.sort((a, b) => b.count - a.count)[0]?.reason || "N/A"}</p>
              <p className="text-xs text-gray-500">Top Reason</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Log Waste</h2>
                <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Raw Material</label>
                  <select
                    value={form.inventoryId}
                    onChange={e => setForm({ ...form, inventoryId: e.target.value })}
                    className="w-full h-10 px-3 border rounded-md text-sm"
                  >
                    <option value="">Select material...</option>
                    {inventory.map(i => (
                      <option key={i.id} value={i.id}>{i.name} ({i.quantity} {i.unit})</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Quantity</label>
                    <Input
                      type="number"
                      value={form.quantity || ""}
                      onChange={e => setForm({ ...form, quantity: Number(e.target.value) })}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Unit</label>
                    <Input value={inventory.find(i => i.id === form.inventoryId)?.unit || "g"} disabled />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Reason</label>
                  <div className="grid grid-cols-3 gap-2">
                    {REASONS.map(r => (
                      <Button
                        key={r}
                        variant={form.reason === r ? "default" : "outline"}
                        size="sm"
                        onClick={() => setForm({ ...form, reason: r })}
                      >
                        {r}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button className="w-full" onClick={handleSubmit} disabled={!form.inventoryId || !form.quantity}>
                  <Save className="w-4 h-4 mr-2" />
                  Log Waste Entry
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Waste Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>Waste History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Material</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Quantity</th>
                  <th className="text-left p-3 text-sm font-medium text-gray-600">Reason</th>
                  <th className="text-right p-3 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {wasteLogs.map((log, i) => (
                  <motion.tr
                    key={log.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3 text-sm text-gray-600">{log.date}</td>
                    <td className="p-3 font-medium">{log.itemName}</td>
                    <td className="p-3 font-mono">{log.quantity} {log.unit}</td>
                    <td className="p-3">
                      <Badge variant={
                        log.reason === "Spoiled" ? "destructive" :
                        log.reason === "Burnt" ? "warning" : "secondary"
                      }>
                        {log.reason}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:bg-red-50"
                        onClick={() => deleteWasteLog(log.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          {wasteLogs.length === 0 && (
            <div className="p-8 text-center text-gray-400">
              <Trash2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No waste logs yet</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
