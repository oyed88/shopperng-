'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Cart, CartItem, Product } from '@/types'

type CartContextType = {
  cart: Cart
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_KEY = 'shopng_cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({ items: [] })

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY)
      if (saved) setCart(JSON.parse(saved))
    } catch {}
  }, [])

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addItem = (product: Product) => {
    setCart(prev => {
      const existing = prev.items.find(i => i.product.id === product.id)
      if (existing) {
        return {
          items: prev.items.map(i =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        }
      }
      return { items: [...prev.items, { product, quantity: 1 }] }
    })
  }

  const removeItem = (productId: string) => {
    setCart(prev => ({ items: prev.items.filter(i => i.product.id !== productId) }))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) { removeItem(productId); return }
    setCart(prev => ({
      items: prev.items.map(i =>
        i.product.id === productId ? { ...i, quantity } : i
      ),
    }))
  }

  const clearCart = () => setCart({ items: [] })

  const totalItems = cart.items.reduce((sum, i) => sum + i.quantity, 0)
  // Prices stored in kobo — divide by 100 for display
  const subtotal = cart.items.reduce((sum, i) => sum + (i.product.price / 100) * i.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
