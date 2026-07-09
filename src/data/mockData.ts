// Menu categories and items
export type Category = {
  id: string
  name: string
  icon: string
}

export type MenuItem = {
  id: string
  name: string
  price: number
  category: string
  available: boolean
  image: string
  description?: string
}

export type InventoryItem = {
  id: string
  name: string
  quantity: number
  unit: string
  reorderLevel: number
  category: string
}

export type Recipe = {
  dishId: string
  ingredients: {
    inventoryId: string
    amount: number
  }[]
}

export type Table = {
  id: string
  number: number
  capacity: number
  status: "empty" | "occupied" | "bill_requested"
}

export type OrderItem = {
  menuItemId: string
  name: string
  price: number
  quantity: number
}

export type Order = {
  id: string
  tableNumber: number
  items: OrderItem[]
  status: "pending" | "preparing" | "ready" | "served"
  createdAt: string
  total: number
}

export type WasteLog = {
  id: string
  inventoryId: string
  itemName: string
  quantity: number
  unit: string
  reason: string
  date: string
}

export const categories: Category[] = [
  { id: "karahi", name: "Karahi", icon: "🍲" },
  { id: "curry", name: "Curry", icon: "🍛" },
  { id: "bbq", name: "BBQ", icon: "🍖" },
  { id: "fastfood", name: "Fast Food", icon: "🍔" },
  { id: "bakery", name: "Bakery", icon: "🥐" },
  { id: "beverages", name: "Beverages", icon: "🥤" },
]

export const menuItems: MenuItem[] = [
  // Karahi
  { id: "m1", name: "Chicken Karahi", price: 1800, category: "karahi", available: true, image: "🍲", description: "Traditional chicken karahi with tomatoes and green chilies" },
  { id: "m2", name: "Mutton Karahi", price: 2800, category: "karahi", available: true, image: "🍲", description: "Tender mutton cooked in karahi style" },
  { id: "m3", name: "Daal Karahi", price: 900, category: "karahi", available: true, image: "🍲", description: "Spicy lentil karahi" },
  { id: "m4", name: "Prawn Karahi", price: 3200, category: "karahi", available: false, image: "🍲", description: "Fresh prawns in karahi masala" },
  
  // Curry
  { id: "m5", name: "Chicken Biryani", price: 450, category: "curry", available: true, image: "🍛", description: "Aromatic chicken biryani with raita" },
  { id: "m6", name: "Mutton Biryani", price: 550, category: "curry", available: true, image: "🍛", description: "Premium mutton biryani" },
  { id: "m7", name: "Chicken Qorma", price: 650, category: "curry", available: true, image: "🍛", description: "Creamy chicken qorma" },
  { id: "m8", name: "Nihari", price: 500, category: "curry", available: true, image: "🍛", description: "Slow-cooked beef nihari" },
  
  // BBQ
  { id: "m9", name: "Chicken Tikka", price: 850, category: "bbq", available: true, image: "🍗", description: "Chargrilled chicken tikka" },
  { id: "m10", name: "Seekh Kebab", price: 750, category: "bbq", available: true, image: "🍢", description: "Minced meat seekh kebab" },
  { id: "m11", name: "Malai Boti", price: 950, category: "bbq", available: true, image: "🍗", description: "Creamy malai boti" },
  { id: "m12", name: "Lamb Chops", price: 1800, category: "bbq", available: false, image: "🍖", description: "Premium lamb chops" },
  
  // Fast Food
  { id: "m13", name: "Zinger Burger", price: 650, category: "fastfood", available: true, image: "🍔", description: "Crispy chicken zinger burger" },
  { id: "m14", name: "Chicken Shawarma", price: 350, category: "fastfood", available: true, image: "🌯", description: "Chicken shawarma wrap" },
  { id: "m15", name: "Loaded Fries", price: 450, category: "fastfood", available: true, image: "🍟", description: "Cheesy loaded fries" },
  { id: "m16", name: "Pizza Slice", price: 300, category: "fastfood", available: true, image: "🍕", description: "Fresh pizza slice" },
  
  // Bakery
  { id: "m17", name: "Chocolate Cake", price: 450, category: "bakery", available: true, image: "🍰", description: "Rich chocolate cake slice" },
  { id: "m18", name: "Croissant", price: 250, category: "bakery", available: true, image: "🥐", description: "Buttery croissant" },
  { id: "m19", name: "Cheesecake", price: 500, category: "bakery", available: true, image: "🍰", description: "New York style cheesecake" },
  { id: "m20", name: "Cinnamon Roll", price: 300, category: "bakery", available: false, image: "🧁", description: "Warm cinnamon roll" },
  
  // Beverages
  { id: "m21", name: "Fresh Lime Soda", price: 200, category: "beverages", available: true, image: "🍋", description: "Refreshing lime soda" },
  { id: "m22", name: "Mint Margarita", price: 250, category: "beverages", available: true, image: "🍹", description: "Cool mint margarita" },
  { id: "m23", name: "Cappuccino", price: 350, category: "beverages", available: true, image: "☕", description: "Italian cappuccino" },
  { id: "m24", name: "Mango Shake", price: 400, category: "beverages", available: true, image: "🥤", description: "Fresh mango milkshake" },
]

export const initialInventory: InventoryItem[] = [
  { id: "inv1", name: "Chicken", quantity: 50000, unit: "g", reorderLevel: 10000, category: "Meat" },
  { id: "inv2", name: "Cooking Oil", quantity: 20000, unit: "ml", reorderLevel: 5000, category: "Oil" },
  { id: "inv3", name: "Flour", quantity: 30000, unit: "g", reorderLevel: 8000, category: "Grains" },
  { id: "inv4", name: "Rice", quantity: 40000, unit: "g", reorderLevel: 10000, category: "Grains" },
  { id: "inv5", name: "Milk", quantity: 15000, unit: "ml", reorderLevel: 4000, category: "Dairy" },
  { id: "inv6", name: "Mutton", quantity: 25000, unit: "g", reorderLevel: 6000, category: "Meat" },
  { id: "inv7", name: "Beef", quantity: 20000, unit: "g", reorderLevel: 5000, category: "Meat" },
  { id: "inv8", name: "Spices", quantity: 5000, unit: "g", reorderLevel: 1000, category: "Spices" },
  { id: "inv9", name: "Tomatoes", quantity: 8000, unit: "g", reorderLevel: 2000, category: "Vegetables" },
  { id: "inv10", name: "Onions", quantity: 10000, unit: "g", reorderLevel: 2500, category: "Vegetables" },
  { id: "inv11", name: "Burger Buns", quantity: 50, unit: "pcs", reorderLevel: 15, category: "Bakery" },
  { id: "inv12", name: "Lettuce", quantity: 2000, unit: "g", reorderLevel: 500, category: "Vegetables" },
  { id: "inv13", name: "Mayonnaise", quantity: 3000, unit: "ml", reorderLevel: 800, category: "Condiments" },
  { id: "inv14", name: "Cheese", quantity: 2000, unit: "g", reorderLevel: 500, category: "Dairy" },
  { id: "inv15", name: "Sugar", quantity: 10000, unit: "g", reorderLevel: 2500, category: "Pantry" },
  { id: "inv16", name: "Butter", quantity: 3000, unit: "g", reorderLevel: 800, category: "Dairy" },
]

// Recipe mappings - which ingredients are used for which dishes
export const recipes: Recipe[] = [
  { dishId: "m1", ingredients: [
    { inventoryId: "inv1", amount: 500 }, // Chicken 500g
    { inventoryId: "inv2", amount: 100 }, // Oil 100ml
    { inventoryId: "inv8", amount: 20 },  // Spices
    { inventoryId: "inv9", amount: 150 }, // Tomatoes
  ]},
  { dishId: "m2", ingredients: [
    { inventoryId: "inv6", amount: 500 }, // Mutton 500g
    { inventoryId: "inv2", amount: 100 }, // Oil
    { inventoryId: "inv8", amount: 25 },  // Spices
    { inventoryId: "inv9", amount: 150 }, // Tomatoes
  ]},
  { dishId: "m5", ingredients: [
    { inventoryId: "inv4", amount: 300 }, // Rice
    { inventoryId: "inv1", amount: 200 }, // Chicken
    { inventoryId: "inv2", amount: 50 },  // Oil
    { inventoryId: "inv8", amount: 15 },  // Spices
  ]},
  { dishId: "m6", ingredients: [
    { inventoryId: "inv4", amount: 300 }, // Rice
    { inventoryId: "inv6", amount: 200 }, // Mutton
    { inventoryId: "inv2", amount: 50 },  // Oil
    { inventoryId: "inv8", amount: 15 },  // Spices
  ]},
  { dishId: "m9", ingredients: [
    { inventoryId: "inv1", amount: 300 }, // Chicken
    { inventoryId: "inv8", amount: 15 },  // Spices
    { inventoryId: "inv2", amount: 30 },  // Oil
  ]},
  { dishId: "m13", ingredients: [
    { inventoryId: "inv1", amount: 150 }, // Chicken fillet
    { inventoryId: "inv11", amount: 1 },  // Bun
    { inventoryId: "inv13", amount: 30 }, // Mayo
    { inventoryId: "inv12", amount: 30 }, // Lettuce
  ]},
  { dishId: "m17", ingredients: [
    { inventoryId: "inv3", amount: 100 }, // Flour
    { inventoryId: "inv5", amount: 100 }, // Milk
    { inventoryId: "inv15", amount: 50 }, // Sugar
    { inventoryId: "inv16", amount: 50 }, // Butter
  ]},
  { dishId: "m23", ingredients: [
    { inventoryId: "inv5", amount: 150 }, // Milk
    { inventoryId: "inv15", amount: 10 }, // Sugar
  ]},
]

export const initialTables: Table[] = [
  { id: "t1", number: 1, capacity: 4, status: "empty" },
  { id: "t2", number: 2, capacity: 4, status: "empty" },
  { id: "t3", number: 3, capacity: 6, status: "occupied" },
  { id: "t4", number: 4, capacity: 2, status: "empty" },
  { id: "t5", number: 5, capacity: 4, status: "empty" },
  { id: "t6", number: 6, capacity: 8, status: "occupied" },
  { id: "t7", number: 7, capacity: 4, status: "bill_requested" },
  { id: "t8", number: 8, capacity: 2, status: "empty" },
  { id: "t9", number: 9, capacity: 6, status: "empty" },
  { id: "t10", number: 10, capacity: 4, status: "empty" },
]

export const salesData = [
  { day: "Mon", sales: 45000 },
  { day: "Tue", sales: 52000 },
  { day: "Wed", sales: 48000 },
  { day: "Thu", sales: 61000 },
  { day: "Fri", sales: 78000 },
  { day: "Sat", sales: 92000 },
  { day: "Sun", sales: 85000 },
]

export const initialWasteLogs: WasteLog[] = [
  { id: "w1", inventoryId: "inv9", itemName: "Tomatoes", quantity: 500, unit: "g", reason: "Spoiled", date: "2026-07-07" },
  { id: "w2", inventoryId: "inv12", itemName: "Lettuce", quantity: 200, unit: "g", reason: "Wilted", date: "2026-07-06" },
  { id: "w3", inventoryId: "inv11", itemName: "Burger Buns", quantity: 3, unit: "pcs", reason: "Burnt", date: "2026-07-05" },
]
