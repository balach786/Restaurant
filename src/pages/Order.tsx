import { useState, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import { useApp } from "../context/AppContext"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Badge } from "../components/ui/badge"
import {
  Search, Plus, Minus, Trash2, ChefHat, CheckCircle2, Receipt,
  ShoppingBag, Filter, X
} from "lucide-react"
import { categories, menuItems, type OrderItem } from "../data/mockData"
import { formatPKR } from "../lib/utils"
import { motion, AnimatePresence } from "framer-motion"

export default function Order() {
  const { createOrder, updateTableStatus, tables } = useApp()
  const [searchParams] = useSearchParams()
  const tableParam = searchParams.get("table")

  const [selectedTable, setSelectedTable] = useState<number>(tableParam ? parseInt(tableParam) : 1)
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [cart, setCart] = useState<OrderItem[]>([])
  const [orderPlaced, setOrderPlaced] = useState(false)

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = activeCategory === "all" || item.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [search, activeCategory])

  const addToCart = (item: typeof menuItems[0]) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItemId === item.id)
      if (existing) {
        return prev.map(c => c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c)
      }
      return [...prev, { menuItemId: item.id, name: item.name, price: item.price, quantity: 1 }]
    })
  }

  const updateQuantity = (menuItemId: string, delta: number) => {
    setCart(prev => prev.map(c => {
      if (c.menuItemId === menuItemId) {
        const newQty = c.quantity + delta
        return newQty > 0 ? { ...c, quantity: newQty } : c
      }
      return c
    }).filter(c => c.quantity > 0))
  }

  const removeFromCart = (menuItemId: string) => {
    setCart(prev => prev.filter(c => c.menuItemId !== menuItemId))
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleSendToKitchen = () => {
    if (cart.length === 0) return
    createOrder(selectedTable, cart)
    setCart([])
    setOrderPlaced(true)
    setTimeout(() => setOrderPlaced(false), 3000)
  }

  const handleMarkServed = () => {
    const table = tables.find(t => t.number === selectedTable)
    if (table) {
      updateTableStatus(table.id, "empty")
    }
    setCart([])
  }

  const handleGenerateBill = () => {
    const table = tables.find(t => t.number === selectedTable)
    if (table) {
      updateTableStatus(table.id, "bill_requested")
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)] animate-fade-in">
      {/* Left - Menu */}
      <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">New Order</h1>
          <div className="flex items-center gap-4 mt-2">
            <p className="text-gray-600">Table</p>
            <select
              value={selectedTable}
              onChange={(e) => setSelectedTable(parseInt(e.target.value))}
              className="px-3 py-1 border rounded-lg text-sm font-medium"
            >
              {tables.map(t => (
                <option key={t.id} value={t.number}>Table {t.number} ({t.capacity} seats)</option>
              ))}
            </select>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant={activeCategory === "all" ? "default" : "outline"}
            onClick={() => setActiveCategory("all")}
            size="sm"
            className="shrink-0"
          >
            <Filter className="w-4 h-4 mr-1" /> All
          </Button>
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              onClick={() => setActiveCategory(cat.id)}
              size="sm"
              className="shrink-0"
            >
              {cat.icon} {cat.name}
            </Button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <AnimatePresence mode="popLayout">
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className={`h-full ${!item.available ? "opacity-50" : "hover:shadow-md"} transition-all cursor-pointer`}
                    onClick={() => item.available && addToCart(item)}
                  >
                    <CardContent className="p-3">
                      <div className="text-4xl mb-2 text-center">{item.image}</div>
                      <p className="font-medium text-sm line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500 line-clamp-1 mb-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-orange-600 text-sm">{formatPKR(item.price)}</span>
                        {item.available ? (
                          <Badge variant="success" className="text-[10px]">Available</Badge>
                        ) : (
                          <Badge variant="destructive" className="text-[10px]">Out</Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right - Cart */}
      <div className="flex flex-col gap-4 overflow-hidden">
        <Card className="flex-1 flex flex-col overflow-hidden">
          <CardHeader className="pb-3 shrink-0">
            <CardTitle className="flex items-center gap-2 text-lg">
              <ShoppingBag className="w-5 h-5" />
              Order Summary
              {cartCount > 0 && (
                <Badge className="ml-auto">{cartCount} items</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No items in cart</p>
                <p className="text-xs mt-1">Click on menu items to add</p>
              </div>
            ) : (
              <div className="space-y-3">
                <AnimatePresence>
                  {cart.map(item => (
                    <motion.div
                      key={item.menuItemId}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{item.name}</p>
                        <p className="text-xs text-gray-500">{formatPKR(item.price)} × {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.menuItemId, -1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center font-medium text-sm">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => updateQuantity(item.menuItemId, 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-red-500 hover:bg-red-50"
                          onClick={() => removeFromCart(item.menuItemId)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </CardContent>

          {/* Total */}
          {cart.length > 0 && (
            <div className="border-t p-4 space-y-3 shrink-0">
              <div className="flex items-center justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-orange-600">{formatPKR(cartTotal)}</span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Button
                  onClick={handleSendToKitchen}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                >
                  <ChefHat className="w-4 h-4" />
                  Send to Kitchen
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="success" onClick={handleMarkServed} size="sm">
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Served
                  </Button>
                  <Button variant="warning" onClick={handleGenerateBill} size="sm">
                    <Receipt className="w-4 h-4" />
                    Generate Bill
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Order Placed Toast */}
        <AnimatePresence>
          {orderPlaced && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-emerald-500 text-white p-4 rounded-lg shadow-lg flex items-center gap-3"
            >
              <CheckCircle2 className="w-6 h-6" />
              <div>
                <p className="font-medium">Order sent to kitchen!</p>
                <p className="text-sm opacity-90">Check KOT for ticket details</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
