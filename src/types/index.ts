// Database row types — mirror your Supabase schema exactly

export type Product = {
  id: string
  name: string
  description: string
  price: number        // stored in kobo (multiply NGN by 100)
  stock: number
  images: string[]     // array of Supabase storage URLs
  category: string
  is_active: boolean
  created_at: string
}

export type Order = {
  id: string
  user_id: string | null   // null for guest checkouts
  status: OrderStatus
  total: number            // in kobo
  shipping_fee: number
  customer_name: string
  customer_email: string
  customer_phone: string
  delivery_address: string
  city: string
  state: string
  payment_reference: string | null
  payment_method: PaymentMethod
  created_at: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  product_name: string    // snapshot at time of order
  product_price: number   // snapshot at time of order
  quantity: number
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentMethod = 'card' | 'bank_transfer' | 'ussd'

// Cart — lives in localStorage / React state, not DB
export type CartItem = {
  product: Product
  quantity: number
}

export type Cart = {
  items: CartItem[]
}

// Paystack webhook payload (simplified)
export type PaystackEvent = {
  event: string
  data: {
    reference: string
    amount: number
    status: string
    metadata: {
      order_id: string
    }
  }
}
