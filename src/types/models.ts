export const PRODUCT_CATEGORIES = [
  'Medicine',
  'Head',
  'Hand',
  'Dental Care',
  'Skin Care',
  'Eye Care',
  'Vitamins & Supplements',
  'Orthopedic Products',
  'Baby Care',
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export type UserRole = 'customer' | 'vendor'

export interface AppUser {
  uid: string
  name: string
  email: string
  role: UserRole
  phone?: string
  address?: string
}

export interface Store {
  id: string
  name: string
  street: string
  city: string
  phone: string
  isOpen: boolean
  rating: number
}

export interface Product {
  id: string
  name: string
  brand: string
  category: ProductCategory
  price: number
  stock: number
  photo: string
  description: string
  rating: number
  suppliers: string
  /** Discount percent, 0 when the product is not on sale. */
  discount: number
  createdAt: number
}

export interface Review {
  id: string
  /** null for the site-wide testimonials shown on the home page. */
  productId: string | null
  author: string
  avatar: string
  text: string
  rating: number
  createdAt: number
}

export interface Customer {
  id: string
  name: string
  email: string
  address: string
  phone: string
  photo: string
  registerDate: number
  spent: number
}

export type SupplierStatus = 'Active' | 'Deactive'

export interface Supplier {
  id: string
  name: string
  address: string
  company: string
  deliveryDate: number
  amount: number
  status: SupplierStatus
}

export type OrderStatus = 'Confirmed' | 'Pending' | 'Cancelled' | 'Shipping'

export interface OrderProduct {
  productId: string
  name: string
  photo: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  userId: string
  userName: string
  userEmail: string
  userPhoto: string
  address: string
  products: OrderProduct[]
  orderDate: number
  price: number
  status: OrderStatus
}

export type TransactionType = 'income' | 'expense' | 'error'

export interface Transaction {
  id: string
  type: TransactionType
  title: string
  email: string | null
  amount: number
  date: number
}

export interface CartItem {
  productId: string
  name: string
  photo: string
  price: number
  quantity: number
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
