'use client'

import Image from 'next/image'
import toast from 'react-hot-toast'
import { Product } from '@/types'
import { formatNaira } from '@/lib/utils'
import { useCart } from '@/hooks/useCart'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem(product)
    toast.success(`Added to cart!`)
  }

  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow group cursor-pointer flex flex-col">
      <div className="relative bg-gray-50 h-36 flex items-center justify-center overflow-hidden">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            width={150}
            height={150}
            className="object-contain h-full w-full p-2 group-hover:scale-105 transition-transform"
          />
        ) : (
          <span className="text-4xl">📦</span>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute top-2 left-2 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            Only {product.stock} left!
          </span>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-xs font-bold text-red-500">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-gray-700 font-medium line-clamp-2 mb-1 flex-1">{product.name}</p>
        <p className="text-sm font-bold text-gray-900 mb-2">{formatNaira(product.price)}</p>

        <div className="flex items-center gap-1 mb-2">
          {[1,2,3,4,5].map(s => (
            <svg key={s} className="w-3 h-3 text-orange-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          ))}
          <span className="text-[10px] text-gray-400">(24)</span>
        </div>

        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:text-gray-400 text-white text-xs font-bold py-2 rounded-lg transition-colors"
        >
          {product.stock === 0 ? 'Out of Stock' : 'ADD TO CART'}
        </button>
      </div>
    </div>
  )
}
