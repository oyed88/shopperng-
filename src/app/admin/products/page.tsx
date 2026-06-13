'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { formatNaira } from '@/lib/utils'

type Product = {
  id: string
  name: string
  description: string
  price: number
  stock: number
  images: string[]
  category: string
  is_active: boolean
}

const CATEGORIES = ['clothing','phones','laptops','electronics','household','school_materials','office_equipment','miscellaneous']

const empty = { name:'', description:'', price:'', stock:'', images:'', category:'clothing', is_active: true }

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState(empty)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')

  const fetchProducts = async () => {
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data || [])
    setLoading(false)
  }

  useEffect(() => { fetchProducts() }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }))
  }

  const openAdd = () => { setEditing(null); setForm(empty); setShowForm(true) }

  const openEdit = (p: Product) => {
    setEditing(p)
    setForm({
      name: p.name,
      description: p.description,
      price: String(p.price / 100),
      stock: String(p.stock),
      images: p.images?.[0] || '',
      category: p.category,
      is_active: p.is_active,
    })
    setShowForm(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const payload = {
      name: form.name,
      description: form.description,
      price: Math.round(parseFloat(form.price) * 100),
      stock: parseInt(form.stock),
      images: form.images ? [form.images] : [],
      category: form.category,
      is_active: form.is_active,
    }
    const url = editing ? `/api/products/${editing.id}` : '/api/products'
    const method = editing ? 'PATCH' : 'POST'
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      toast.success(editing ? 'Product updated!' : 'Product added!')
      setShowForm(false)
      fetchProducts()
    } else {
      toast.error('Failed to save product')
    }
    setSaving(false)
  }

  const toggleActive = async (p: Product) => {
    const res = await fetch(`/api/products/${p.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: !p.is_active }),
    })
    if (res.ok) {
      toast.success(p.is_active ? 'Product hidden from shop' : 'Product visible in shop')
      fetchProducts()
    }
  }

  const deleteProduct = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
    if (res.ok) { toast.success('Product deleted'); fetchProducts() }
    else toast.error('Failed to delete')
  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen flex">
      <aside className="w-52 bg-white border-r border-gray-100 flex flex-col py-6 px-4 shrink-0">
        <Link href="/admin/orders" className="text-lg font-semibold mb-8 block">
          Shopper<span className="text-green-500">NG</span>
          <span className="text-xs font-normal text-gray-400 ml-1">admin</span>
        </Link>
        <nav className="space-y-1">
          <Link href="/admin/orders" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            📦 Orders
          </Link>
          <Link href="/admin/products" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm bg-green-50 text-green-700 font-medium">
            🛍️ Products
          </Link>
        </nav>
        <div className="mt-auto">
          <Link href="/shop" className="text-xs text-gray-400 hover:text-gray-600 block px-3">← Back to shop</Link>
        </div>
      </aside>

      <main className="flex-1 p-6 bg-gray-50 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold">Products</h1>
            <p className="text-sm text-gray-400">{products.length} total products</p>
          </div>
          <button onClick={openAdd} className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            + Add Product
          </button>
        </div>

        <div className="mb-4">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products or category..."
            className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm w-full max-w-sm focus:outline-none focus:border-green-400" />
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400 text-sm">Loading products...</div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-medium text-gray-400 px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.images?.[0] ? (
                          <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-gray-100" />
                        ) : (
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">📦</div>
                        )}
                        <span className="font-medium text-gray-900">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 capitalize">{p.category.replace('_', ' ')}</td>
                    <td className="px-4 py-3 font-medium text-green-600">{formatNaira(p.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${p.stock > 5 ? 'bg-green-100 text-green-700' : p.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-600'}`}>
                        {p.stock} left
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleActive(p)}
                        className={`text-xs font-medium px-2 py-0.5 rounded-full cursor-pointer transition-colors ${p.is_active ? 'bg-green-100 text-green-700 hover:bg-red-100 hover:text-red-600' : 'bg-gray-100 text-gray-500 hover:bg-green-100 hover:text-green-700'}`}>
                        {p.is_active ? '✓ Visible' : '✗ Hidden'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)} className="text-xs text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                        <span className="text-gray-200">|</span>
                        <button onClick={() => deleteProduct(p.id, p.name)} className="text-xs text-red-400 hover:text-red-600 font-medium">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400 text-sm">No products found.</div>
            )}
          </div>
        )}
      </main>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-semibold text-lg">{editing ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Product Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required placeholder="e.g. Samsung Galaxy A25" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-400" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={2} placeholder="Short product description..." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-400 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Price (₦) *</label>
                  <input name="price" value={form.price} onChange={handleChange} required type="number" min="0" placeholder="e.g. 25000" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-400" />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Stock Quantity *</label>
                  <input name="stock" value={form.stock} onChange={handleChange} required type="number" min="0" placeholder="e.g. 20" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-400" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Category *</label>
                <select name="category" value={form.category} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-400">
                  {CATEGORIES.map(c => <option key={c} value={c}>{c.replace('_', ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Image URL</label>
                <input name="images" value={form.images} onChange={handleChange} placeholder="https://images.unsplash.com/..." className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-green-400" />
                <p className="text-xs text-gray-400 mt-1">Paste a direct image link (from Unsplash, Google Images, etc.)</p>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="is_active" id="is_active" checked={form.is_active as boolean} onChange={handleChange} className="accent-green-500" />
                <label htmlFor="is_active" className="text-sm text-gray-600">Show in shop (visible to customers)</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-gray-200 text-gray-600 text-sm font-medium py-2.5 rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50">
                  {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
