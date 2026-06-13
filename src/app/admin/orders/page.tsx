'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatNaira, statusColor } from '@/lib/utils'

type Order = {
  id: string
  customer_name: string
  customer_email: string
  customer_phone: string
  delivery_address: string
  city: string
  status: string
  total: number
  payment_method: string
  created_at: string
  order_items?: { product_name: string; quantity: number; product_price: number }[]
}

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_MESSAGES: Record<string, string> = {
  processing: 'Your order #{id} on ShopperNG is being processed and will be shipped soon.',
  shipped: 'Great news! Your order #{id} has been shipped. Expect delivery within 1-3 business days.',
  delivered: 'Your order #{id} has been delivered. Thank you for shopping with ShopperNG!',
  cancelled: 'Your order #{id} has been cancelled. Contact support if you have questions.',
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Order | null>(null)
  const [updating, setUpdating] = useState(false)
  const [msg, setMsg] = useState('')
  const [filter, setFilter] = useState('all')

  const fetchOrders = async () => {
    const res = await fetch('/api/orders')
    const data = await res.json()
    setOrders(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchOrders() }, [])

  const updateStatus = async (orderId: string, newStatus: string) => {
    setUpdating(true)
    const res = await fetch(`/api/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    })
    if (res.ok) {
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
      if (selected?.id === orderId) setSelected(prev => prev ? { ...prev, status: newStatus } : null)
      const template = STATUS_MESSAGES[newStatus]
      if (template) {
        setMsg(template.replace('{id}', orderId.slice(0, 8).toUpperCase()))
      }
    }
    setUpdating(false)
  }

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    revenue: orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0),
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-52 bg-white border-r border-gray-100 flex flex-col py-6 px-4 shrink-0">
        <Link href="/admin/orders" className="text-lg font-semibold mb-8 block">
          Shopper<span className="text-green-500">NG</span>
          <span className="text-xs font-normal text-gray-400 ml-1">admin</span>
        </Link>
        <nav className="space-y-1">
          <Link href="/admin/orders" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm bg-green-50 text-green-700 font-medium">
            📦 Orders
          </Link>
          <Link href="/admin/products" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            🛍️ Products
          </Link>
        </nav>
        <div className="mt-auto">
          <Link href="/shop" className="text-xs text-gray-400 hover:text-gray-600 block px-3">← Back to shop</Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 bg-gray-50 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">Orders</h1>
          <button onClick={fetchOrders} className="text-sm text-green-600 hover:text-green-700 font-medium">↻ Refresh</button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-3 mb-6">
          {[
            { label: 'Total', value: stats.total },
            { label: 'Pending', value: stats.pending },
            { label: 'Processing', value: stats.processing },
            { label: 'Delivered', value: stats.delivered },
            { label: 'Revenue', value: formatNaira(stats.revenue) },
          ].map(s => (
            <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4">
              <p className="text-xs text-gray-400 mb-1">{s.label}</p>
              <p className="text-lg font-semibold">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4">
          {['all', ...STATUSES].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${filter === s ? 'bg-green-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {s}
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          {/* Orders table */}
          <div className="flex-1 bg-white border border-gray-100 rounded-xl overflow-hidden">
            {loading ? (
              <div className="text-center py-12 text-gray-400 text-sm">Loading orders...</div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm">No orders found.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Order', 'Customer', 'Total', 'Payment', 'Status', 'Date', 'Action'].map(h => (
                      <th key={h} className="text-left text-xs font-medium text-gray-400 px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(order => (
                    <tr key={order.id} className={`hover:bg-gray-50 cursor-pointer transition-colors ${selected?.id === order.id ? 'bg-green-50' : ''}`}
                      onClick={() => { setSelected(order); setMsg('') }}>
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{order.id.slice(0, 8).toUpperCase()}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900">{order.customer_name}</p>
                        <p className="text-xs text-gray-400">{order.customer_phone}</p>
                      </td>
                      <td className="px-4 py-3 font-medium text-green-600">{formatNaira(order.total)}</td>
                      <td className="px-4 py-3 text-gray-500 capitalize text-xs">{order.payment_method.replace('_', ' ')}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(order.status)}`}>{order.status}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">{new Date(order.created_at).toLocaleDateString('en-NG')}</td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onClick={e => e.stopPropagation()}
                          onChange={e => updateStatus(order.id, e.target.value)}
                          disabled={updating}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:border-green-400"
                        >
                          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Order detail panel */}
          {selected && (
            <div className="w-72 shrink-0 space-y-3">
              <div className="bg-white border border-gray-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-sm">Order #{selected.id.slice(0, 8).toUpperCase()}</h3>
                  <button onClick={() => setSelected(null)} className="text-gray-300 hover:text-gray-500">✕</button>
                </div>
                <div className="space-y-2 text-xs text-gray-600">
                  <div><span className="text-gray-400">Customer</span><p className="font-medium">{selected.customer_name}</p></div>
                  <div><span className="text-gray-400">Email</span><p>{selected.customer_email}</p></div>
                  <div><span className="text-gray-400">Phone</span><p>{selected.customer_phone}</p></div>
                  <div><span className="text-gray-400">Address</span><p>{selected.delivery_address}, {selected.city}</p></div>
                  <div><span className="text-gray-400">Total</span><p className="font-medium text-green-600">{formatNaira(selected.total)}</p></div>
                  <div><span className="text-gray-400">Status</span>
                    <span className={`ml-2 text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(selected.status)}`}>{selected.status}</span>
                  </div>
                </div>
              </div>

              {/* Update status */}
              <div className="bg-white border border-gray-100 rounded-xl p-4">
                <h3 className="font-medium text-sm mb-3">Update Status</h3>
                <div className="space-y-2">
                  {STATUSES.map(s => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)} disabled={updating || selected.status === s}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${selected.status === s ? 'bg-green-500 text-white' : 'bg-gray-50 hover:bg-green-50 hover:text-green-700 text-gray-600'}`}>
                      {selected.status === s ? '✓ ' : ''}{s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notification message */}
              {msg && (
                <div className="bg-white border border-green-200 rounded-xl p-4">
                  <h3 className="font-medium text-sm mb-2 text-green-700">📨 Notify Customer</h3>
                  <p className="text-xs text-gray-600 mb-3 bg-gray-50 p-2 rounded-lg">{msg}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <a href={`https://wa.me/${selected.customer_phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-center text-xs bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600">
                      💬 WhatsApp
                    </a>
                    <a href={`mailto:${selected.customer_email}?subject=Order Update - ShopperNG&body=${encodeURIComponent(msg)}`}
                      className="text-center text-xs bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600">
                      📧 Email
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
