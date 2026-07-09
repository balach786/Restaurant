import { useState, useMemo } from "react"
import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Badge } from "../components/ui/badge"
import {
  Search, Plus, Edit, Trash2, AlertTriangle, Package,
  Filter, ArrowUpDown, X, Save
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import type { InventoryItem } from "../data/mockData"

export default function Inventory() {
  const { inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem } = useApp()
  const [search, setSearch] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [sortBy, setSortBy] = useState<"name" | "quantity" | "status">("name")
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null)

  const categories = useMemo(() => {
    return [...new Set(inventory.map(i => i.category))]
  }, [inventory])

  const filteredItems = useMemo(() => {
    let items = inventory.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = filterCategory === "all" || item.category === filterCategory
      return matchesSearch && matchesCategory
    })

    items.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name)
      if (sortBy === "quantity") return a.quantity - b.quantity
      // status: low stock first
      const aLow = a.quantity <= a.reorderLevel ? 0 : 1
      const bLow = b.quantity <= b.reorderLevel ? 0 : 1
      return aLow - bLow
    })

    return items
  }, [inventory, search, filterCategory, sortBy])

  const lowStockCount = inventory.filter(i => i.quantity <= i.reorderLevel).length

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Package className="w-8 h-8" />
            Inventory Management
          </h1>
          <p className="text-gray-600 mt-1">Track raw materials and stock levels</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="w-4 h-4" />
          Add Item
        </Button>
      </div>

      {/* Alert */}
      {lowStockCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3"
        >
          <AlertTriangle className="w-6 h-6 text-red-600 shrink-0" />
          <div>
            <p className="font-medium text-red-800">Low Stock Alert</p>
            <p className="text-sm text-red-600">{lowStockCount} item(s) are below reorder level and need immediate restocking</p>
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search inventory..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border rounded-md text-sm"
            >
              <option value="name">Sort by Name</option>
              <option value="quantity">Sort by Quantity</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Raw Material</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Quantity</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Unit</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Reorder Level</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Category</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-right p-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredItems.map((item, i) => {
                    const isLow = item.quantity <= item.reorderLevel
                    return (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: i * 0.02 }}
                        className={`border-b hover:bg-gray-50 ${isLow ? "bg-red-50/50" : ""}`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            {isLow && <AlertTriangle className="w-4 h-4 text-red-500" />}
                            <span className="font-medium">{item.name}</span>
                          </div>
                        </td>
                        <td className="p-4 font-mono">{item.quantity.toLocaleString()}</td>
                        <td className="p-4 text-gray-600">{item.unit}</td>
                        <td className="p-4 text-gray-600">{item.reorderLevel.toLocaleString()}</td>
                        <td className="p-4">
                          <Badge variant="outline">{item.category}</Badge>
                        </td>
                        <td className="p-4">
                          {isLow ? (
                            <Badge variant="destructive" className="gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Low Stock
                            </Badge>
                          ) : (
                            <Badge variant="success">In Stock</Badge>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => setEditingItem(item)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-red-500 hover:bg-red-50"
                              onClick={() => deleteInventoryItem(item.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    )
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
          {filteredItems.length === 0 && (
            <div className="p-12 text-center text-gray-400">
              <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No items found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <InventoryModal
        open={showAddModal || editingItem !== null}
        item={editingItem}
        onClose={() => { setShowAddModal(false); setEditingItem(null) }}
        onSave={(data) => {
          if (editingItem) {
            updateInventoryItem(editingItem.id, data)
          } else {
            addInventoryItem(data)
          }
          setShowAddModal(false)
          setEditingItem(null)
        }}
      />
    </div>
  )
}

function InventoryModal({
  open, item, onClose, onSave
}: {
  open: boolean
  item: InventoryItem | null
  onClose: () => void
  onSave: (data: Omit<InventoryItem, "id">) => void
}) {
  const [form, setForm] = useState({
    name: item?.name || "",
    quantity: item?.quantity || 0,
    unit: item?.unit || "g",
    reorderLevel: item?.reorderLevel || 0,
    category: item?.category || "",
  })

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">{item ? "Edit Item" : "Add New Item"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <Input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Chicken"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Quantity</label>
              <Input
                type="number"
                value={form.quantity}
                onChange={e => setForm({ ...form, quantity: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Unit</label>
              <select
                value={form.unit}
                onChange={e => setForm({ ...form, unit: e.target.value })}
                className="w-full h-10 px-3 border rounded-md text-sm"
              >
                <option value="g">Grams (g)</option>
                <option value="kg">Kilograms (kg)</option>
                <option value="ml">Milliliters (ml)</option>
                <option value="L">Liters (L)</option>
                <option value="pcs">Pieces (pcs)</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Reorder Level</label>
              <Input
                type="number"
                value={form.reorderLevel}
                onChange={e => setForm({ ...form, reorderLevel: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Category</label>
              <Input
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                placeholder="e.g., Meat"
              />
            </div>
          </div>
          <Button
            className="w-full"
            onClick={() => form.name && onSave(form)}
            disabled={!form.name}
          >
            <Save className="w-4 h-4 mr-2" />
            {item ? "Update Item" : "Add Item"}
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
