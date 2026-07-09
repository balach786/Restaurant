import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import {
  initialInventory, initialTables, initialWasteLogs,
  recipes, menuItems,
  type InventoryItem, type Table, type Order, type OrderItem, type WasteLog
} from "../data/mockData"
import { generateId } from "../lib/utils"

interface AppContextType {
  inventory: InventoryItem[]
  tables: Table[]
  orders: Order[]
  wasteLogs: WasteLog[]
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void
  addInventoryItem: (item: Omit<InventoryItem, "id">) => void
  deleteInventoryItem: (id: string) => void
  updateTableStatus: (id: string, status: Table["status"]) => void
  createOrder: (tableNumber: number, items: OrderItem[]) => Order
  updateOrderStatus: (id: string, status: Order["status"]) => void
  markOrderServed: (id: string) => void
  addWasteLog: (log: Omit<WasteLog, "id" | "date">) => void
  deleteWasteLog: (id: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory)
  const [tables, setTables] = useState<Table[]>(initialTables)
  const [orders, setOrders] = useState<Order[]>([])
  const [wasteLogs, setWasteLogs] = useState<WasteLog[]>(initialWasteLogs)

  const updateInventoryItem = useCallback((id: string, updates: Partial<InventoryItem>) => {
    setInventory(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item))
  }, [])

  const addInventoryItem = useCallback((item: Omit<InventoryItem, "id">) => {
    setInventory(prev => [...prev, { ...item, id: `inv_${generateId()}` }])
  }, [])

  const deleteInventoryItem = useCallback((id: string) => {
    setInventory(prev => prev.filter(item => item.id !== id))
  }, [])

  const updateTableStatus = useCallback((id: string, status: Table["status"]) => {
    setTables(prev => prev.map(t => t.id === id ? { ...t, status } : t))
  }, [])

  const createOrder = useCallback((tableNumber: number, items: OrderItem[]): Order => {
    const order: Order = {
      id: `ORD-${generateId()}`,
      tableNumber,
      items,
      status: "pending",
      createdAt: new Date().toISOString(),
      total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }
    setOrders(prev => [order, ...prev])
    // Mark table occupied
    setTables(prev => prev.map(t => t.number === tableNumber && t.status === "empty"
      ? { ...t, status: "occupied" as const } : t))
    return order
  }, [])

  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
  }, [])

  // HERO FEATURE: Mark served → deduct stock via recipes
  const markOrderServed = useCallback((id: string) => {
    const order = orders.find(o => o.id === id)
    if (!order) return

    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: "served" as const } : o))

    // Deduct inventory via recipes
    const deductions: Record<string, number> = {}
    order.items.forEach(orderItem => {
      const menuItem = menuItems.find(m => m.id === orderItem.menuItemId)
      if (!menuItem) return
      const recipe = recipes.find(r => r.dishId === menuItem.id)
      if (!recipe) return
      recipe.ingredients.forEach(ing => {
        deductions[ing.inventoryId] = (deductions[ing.inventoryId] || 0) + (ing.amount * orderItem.quantity)
      })
    })

    setInventory(prev => prev.map(item => {
      const ded = deductions[item.id]
      if (ded) {
        return { ...item, quantity: Math.max(0, item.quantity - ded) }
      }
      return item
    }))

    // If all orders for this table are served, free up table
    const tableOrders = orders.filter(o => o.tableNumber === order.tableNumber && o.id !== id)
    const allServed = tableOrders.every(o => o.status === "served")
    if (allServed) {
      setTables(prev => prev.map(t => t.number === order.tableNumber
        ? { ...t, status: "empty" as const } : t))
    }
  }, [orders])

  const addWasteLog = useCallback((log: Omit<WasteLog, "id" | "date">) => {
    const newLog: WasteLog = {
      ...log,
      id: `w_${generateId()}`,
      date: new Date().toISOString().split("T")[0],
    }
    setWasteLogs(prev => [newLog, ...prev])
    // Also deduct from inventory
    setInventory(prev => prev.map(item =>
      item.id === log.inventoryId
        ? { ...item, quantity: Math.max(0, item.quantity - log.quantity) }
        : item
    ))
  }, [])

  const deleteWasteLog = useCallback((id: string) => {
    setWasteLogs(prev => prev.filter(l => l.id !== id))
  }, [])

  return (
    <AppContext.Provider value={{
      inventory, tables, orders, wasteLogs,
      updateInventoryItem, addInventoryItem, deleteInventoryItem,
      updateTableStatus, createOrder, updateOrderStatus, markOrderServed,
      addWasteLog, deleteWasteLog,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
