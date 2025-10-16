export type UserRole = "user" | "warehouse_editor" | "admin"

export type OrderStatus = "pending" | "processing" | "completed" | "cancelled"

export interface Profile {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  description: string | null
  image_url: string | null
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  category_id: string | null
  image_url: string | null
  stock: number
  is_active: boolean
  created_at: string
  updated_at: string
  category?: Category
}

export interface Discount {
  id: string
  code: string
  description: string | null
  discount_percent: number
  valid_from: string
  valid_until: string
  is_active: boolean
  created_at: string
}

export interface Combo {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  is_active: boolean
  created_at: string
  updated_at: string
  combo_products?: ComboProduct[]
}

export interface ComboProduct {
  id: string
  combo_id: string
  product_id: string
  quantity: number
  product?: Product
}

export interface Order {
  id: string
  user_id: string
  total: number
  discount_code: string | null
  discount_amount: number
  final_total: number
  status: OrderStatus
  created_at: string
  updated_at: string
  order_items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string | null
  combo_id: string | null
  quantity: number
  unit_price: number
  subtotal: number
  created_at: string
  product?: Product
  combo?: Combo
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string | null
  combo_id: string | null
  quantity: number
  created_at: string
  updated_at: string
  product?: Product
  combo?: Combo
}
