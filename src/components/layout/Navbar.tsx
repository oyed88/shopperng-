'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/hooks/useCart'

export default function Navbar() {
  const { totalItems } = useCart()
  const [search, setSearch] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) router.push(`/shop?search=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top bar */}
      <div className="bg-green-600 text-white text-xs py-1.5 px-4 text-center">
        🚚 Fast delivery to Lagos, Abuja, Port Harcourt, Akure & 5 more cities
      </div>

      {/* Main navbar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
          {/* Logo */}
          <Link href="/shop" className="shrink-0">
            <Image src="/logo.png" alt="ShopperNG" width={160} height={55} className="h-14 w-auto object-contain" priority />
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 flex">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products, brands and categories..."
              className="flex-1 border-2 border-green-500 rounded-l-lg px-4 py-2 text-sm focus:outline-none focus:border-green-600"
            />
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-r-lg transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          {/* Right icons */}
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/login" className="hidden sm:flex flex-col items-center text-gray-600 hover:text-green-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-xs mt-0.5">Account</span>
            </Link>

            <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-green-600 transition-colors relative">
              <div className="relative">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="text-xs mt-0.5">Cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <div className="bg-gray-800 text-white">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {[
            ['All Products','/shop'],
            ['Phones','/shop?cat=phones'],
            ['Laptops','/shop?cat=laptops'],
            ['Electronics','/shop?cat=electronics'],
            ['Household','/shop?cat=household'],
            ['Clothing','/shop?cat=clothing'],
            ['Health & Beauty','/shop?cat=health_beauty'],
            ['Food & Grocery','/shop?cat=food_grocery'],
            ['Auto','/shop?cat=auto_accessories'],
            ['Office & School','/shop?cat=office_equipment'],
            ['Returns','/returns'],
          ].map(([label, href]) => (
            <Link key={label} href={href}
              className="text-xs whitespace-nowrap px-3 py-2.5 hover:bg-green-600 transition-colors">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}
