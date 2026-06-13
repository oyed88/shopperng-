'use client'

import Link from 'next/link'
import { useCart } from '@/hooks/useCart'
import { formatNaira } from '@/lib/utils'
import Navbar from '@/components/layout/Navbar'

const SHIPPING_FEE = 150000 // ₦1,500 in kobo

export default function CartPage() {
  const { cart, updateQuantity, removeItem, subtotal, totalItems } = useCart()

  const shippingFee = totalItems > 0 ? SHIPPING_FEE / 100 : 0
  const total = subtotal + shippingFee

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-xl font-semibold mb-6">Your cart</h1>

        {cart.items.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🛒</p>
            <p className="text-sm mb-4">Your cart is empty</p>
            <Link href="/shop" className="btn-primary text-sm">Browse products</Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="card divide-y divide-gray-100">
              {cart.items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="bg-gray-50 rounded-lg w-14 h-14 flex items-center justify-center text-2xl shrink-0">
                    {product.images?.[0] ? (
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-contain rounded-lg" />
                    ) : '📦'}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-sm text-brand-500">{formatNaira(product.price)}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-7 h-7 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center text-base"
                    >−</button>
                    <span className="text-sm font-medium w-5 text-center">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-7 h-7 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center text-base"
                    >+</button>
                  </div>

                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors ml-1"
                    aria-label="Remove item"
                  >✕</button>
                </div>
              ))}
            </div>

            <div className="card space-y-2">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Subtotal</span><span>₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Shipping</span><span>₦{shippingFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-gray-100">
                <span>Total</span><span>₦{total.toLocaleString()}</span>
              </div>

              <Link href="/checkout" className="btn-primary w-full text-center block mt-4 text-sm">
                Proceed to checkout →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
