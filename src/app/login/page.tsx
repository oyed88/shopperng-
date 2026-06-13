'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false) }
    else router.push('/shop')
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: name, phone } }
    })
    if (error) { setError(error.message); setLoading(false) }
    else { setError(''); setTab('login'); setLoading(false); alert('Account created! Please sign in.') }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 py-4 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/shop">
            <Image src="/logo.png" alt="ShopperNG" width={160} height={55} className="h-14 w-auto object-contain brightness-0 invert" priority />
          </Link>
          <Link href="/shop" className="text-white text-sm hover:underline">Continue Shopping →</Link>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-10">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button onClick={() => setTab('login')}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${tab === 'login' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500 hover:text-gray-700'}`}>
            Sign In
          </button>
          <button onClick={() => setTab('register')}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${tab === 'register' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500 hover:text-gray-700'}`}>
            Register
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          {tab === 'login' ? (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Welcome back!</h2>
              <p className="text-sm text-gray-500 mb-6">Sign in to your ShopperNG account</p>
              {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-3 py-2 rounded-lg mb-4">{error}</div>}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" className="input" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="input" />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
                  {loading ? 'Signing in...' : 'SIGN IN'}
                </button>
              </form>
              <p className="text-center text-sm text-gray-500 mt-4">
                Don't have an account?{' '}
                <button onClick={() => setTab('register')} className="text-green-600 font-semibold hover:underline">Register</button>
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Create Account</h2>
              <p className="text-sm text-gray-500 mb-6">Join millions of shoppers on ShopperNG</p>
              {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-3 py-2 rounded-lg mb-4">{error}</div>}
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Full Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Chidi Okafor" className="input" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Phone Number</label>
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required placeholder="+234 801 234 5678" className="input" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" className="input" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="At least 6 characters" minLength={6} className="input" />
                </div>
                <p className="text-xs text-gray-400">By creating an account, you agree to our Terms & Conditions and Privacy Policy.</p>
                <button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
                  {loading ? 'Creating account...' : 'CREATE ACCOUNT'}
                </button>
              </form>
              <p className="text-center text-sm text-gray-500 mt-4">
                Already have an account?{' '}
                <button onClick={() => setTab('login')} className="text-green-600 font-semibold hover:underline">Sign In</button>
              </p>
            </>
          )}
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[['🚚','Fast Delivery','All 9 cities'],['🔒','Secure Pay','100% protected'],['↩️','Easy Returns','7-day policy']].map(([icon, title, sub]) => (
            <div key={title} className="bg-white border border-gray-100 rounded-xl p-3 text-center">
              <p className="text-xl mb-1">{icon}</p>
              <p className="text-xs font-semibold text-gray-700">{title}</p>
              <p className="text-xs text-gray-400">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
