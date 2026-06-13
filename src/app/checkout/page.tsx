'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { useCart } from '@/hooks/useCart'
import Navbar from '@/components/layout/Navbar'

const SHIPPING_FEE = 1500
const CITIES = ['Akure','Lagos','Port Harcourt','Abuja','Ondo','Ibadan','Osogbo','Asaba','Abeokuta']
const PAYSTACK_KEY = 'pk_test_0bb6145724d60f1c53c6b7f6f4c8badd5fc93303'

// ⚠️ Update these with your client's real bank details
const BANK_DETAILS = {
  bankName: 'First Bank of Nigeria',
  accountName: 'ShopperNG Limited',
  accountNumber: '3012345678',
}

export default function CheckoutPage() {
  const { cart, subtotal, totalItems, clearCart } = useCart()
  const router = useRouter()
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', address:'', city:'' })
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer')
  const [loading, setLoading] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState('')

  const total = subtotal + SHIPPING_FEE

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const saveOrder = async (ref: string) => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: form.firstName + ' ' + form.lastName,
        customer_email: form.email,
        customer_phone: form.phone,
        delivery_address: form.address,
        city: form.city,
        state: form.city,
        payment_method: paymentMethod,
        payment_reference: ref,
        items: cart.items.map(({ product, quantity }) => ({
          product_id: product.id,
          product_name: product.name,
          product_price: product.price,
          quantity,
        })),
        total: total * 100,
        shipping_fee: SHIPPING_FEE * 100,
      }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Failed to create order')
    return data.orderId
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.city) { toast.error('Please select a delivery city'); return }
    if (cart.items.length === 0) { toast.error('Your cart is empty'); return }
    setLoading(true)

    try {
      if (paymentMethod === 'card') {
        const script = document.createElement('script')
        script.src = 'https://js.paystack.co/v1/inline.js'
        script.async = true
        script.onload = function() {
          const win = window as any
          const handler = win.PaystackPop.setup({
            key: PAYSTACK_KEY,
            email: form.email,
            amount: total * 100,
            currency: 'NGN',
            ref: 'shopperng_' + Date.now(),
            callback: function(response: any) {
              saveOrder(response.reference).then(id => {
                clearCart()
                router.push('/order-confirmation?id=' + id)
              }).catch(() => {
                toast.error('Order failed. Contact support.')
                setLoading(false)
              })
            },
            onClose: function() {
              toast('Payment cancelled')
              setLoading(false)
            }
          })
          handler.openIframe()
        }
        document.head.appendChild(script)
      } else if (paymentMethod === 'bank_transfer') {
        // Save order first, then show bank details
        const id = await saveOrder('')
        setOrderId(id)
        setOrderPlaced(true)
        clearCart()
        setLoading(false)
      } else {
        const id = await saveOrder('')
        clearCart()
        router.push('/order-confirmation?id=' + id)
      }
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong')
      setLoading(false)
    }
  }

  // Show bank transfer details after order is placed
  if (orderPlaced) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-lg mx-auto px-4 py-12">
          <div className="card text-center mb-4">
            <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🏦</span>
            </div>
            <h1 className="text-xl font-semibold mb-1">Complete Your Payment</h1>
            <p className="text-sm text-gray-500">Transfer <strong className="text-green-600">₦{total.toLocaleString()}</strong> to the account below to confirm your order.</p>
          </div>

          <div className="card mb-4">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">Bank Account Details</h2>
            <div className="space-y-3">
              {[
                { label: 'Bank Name', value: BANK_DETAILS.bankName },
                { label: 'Account Name', value: BANK_DETAILS.accountName },
                { label: 'Account Number', value: BANK_DETAILS.accountNumber },
                { label: 'Amount', value: `₦${total.toLocaleString()}` },
                { label: 'Reference', value: orderId.slice(0, 8).toUpperCase() },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                  <span className="text-sm text-gray-500">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">{value}</span>
                    {(label === 'Account Number' || label === 'Amount') && (
                      <button onClick={() => { navigator.clipboard.writeText(value); toast.success('Copied!') }}
                        className="text-xs text-green-600 hover:text-green-700 font-medium border border-green-200 px-2 py-0.5 rounded">
                        Copy
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4 mb-4">
            <p className="text-sm text-yellow-800 font-medium mb-1">⚠️ Important</p>
            <ul className="text-xs text-yellow-700 space-y-1">
              <li>• Use <strong>{orderId.slice(0, 8).toUpperCase()}</strong> as your transfer narration/description</li>
              <li>• Send proof of payment via WhatsApp to confirm your order</li>
              <li>• Your order will be processed after payment is confirmed</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <a href="https://wa.me/2348149769770" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 text-white text-sm font-medium py-3 rounded-lg hover:bg-green-600">
              💬 Send Proof
            </a>
            <button onClick={() => router.push('/order-confirmation?id=' + orderId)}
              className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 text-sm font-medium py-3 rounded-lg hover:bg-gray-200">
              View Order
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-xl font-semibold mb-6">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="card">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">Delivery details</h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div><label className="text-xs text-gray-500 mb-1 block">First name</label><input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="Chidi" className="input" /></div>
              <div><label className="text-xs text-gray-500 mb-1 block">Last name</label><input name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Okafor" className="input" /></div>
            </div>
            <div className="mb-3"><label className="text-xs text-gray-500 mb-1 block">Email</label><input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className="input" /></div>
            <div className="mb-3"><label className="text-xs text-gray-500 mb-1 block">Phone</label><input name="phone" value={form.phone} onChange={handleChange} required placeholder="+234 801 234 5678" className="input" /></div>
            <div className="mb-3"><label className="text-xs text-gray-500 mb-1 block">Address</label><input name="address" value={form.address} onChange={handleChange} required placeholder="12 Allen Ave" className="input" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Delivery city</label>
              <select name="city" value={form.city} onChange={handleChange} required className="input">
                <option value="">Select city</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="card">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">Payment method</h2>
            {[
              ['card','💳 Card payment','Visa, Mastercard via Paystack'],
              ['bank_transfer','🏦 Bank transfer','Pay directly into our bank account'],
              ['ussd','📱 USSD','Pay with your bank USSD code']
            ].map(([val, label, sub]) => (
              <label key={val} className={"flex items-center gap-3 p-3 rounded-lg border cursor-pointer mb-2 transition-colors " + (paymentMethod === val ? 'border-green-500 bg-green-50' : 'border-gray-100 hover:bg-gray-50')}>
                <input type="radio" name="payment" value={val} checked={paymentMethod === val} onChange={() => setPaymentMethod(val)} className="accent-green-500" />
                <div><p className="text-sm font-medium">{label}</p><p className="text-xs text-gray-400">{sub}</p></div>
              </label>
            ))}
          </div>

          <div className="card">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">Order summary</h2>
            <div className="space-y-1.5 text-sm text-gray-500">
              <div className="flex justify-between"><span>Subtotal ({totalItems} items)</span><span>₦{subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>₦{SHIPPING_FEE.toLocaleString()}</span></div>
              <div className="flex justify-between font-semibold text-gray-900 pt-2 border-t border-gray-100 mt-2"><span>Total</span><span>₦{total.toLocaleString()}</span></div>
            </div>
            <button type="submit" disabled={loading} className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg transition-colors disabled:opacity-50">
              {loading ? 'Processing…' : 'Pay ₦' + total.toLocaleString() + ' →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
