import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8 w-full flex-1">
        {children}
      </main>
      <footer className="border-t border-gray-100 bg-white mt-10">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">
            <div>
              <p className="font-semibold text-gray-900 mb-3">ShopperNG</p>
              <p className="text-xs text-gray-500 leading-relaxed">Shop Smart. Live Better. Fast delivery across Nigeria.</p>
            </div>
            <div>
              <p className="font-medium text-gray-700 mb-3 text-sm">Quick Links</p>
              <ul className="space-y-2 text-xs text-gray-500">
                <li><Link href="/shop" className="hover:text-green-600">All Products</Link></li>
                <li><Link href="/cart" className="hover:text-green-600">My Cart</Link></li>
                <li><Link href="/returns" className="hover:text-green-600">Returns & Refunds</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-gray-700 mb-3 text-sm">Delivery Cities</p>
              <ul className="space-y-2 text-xs text-gray-500">
                <li>Lagos • Abuja</li>
                <li>Port Harcourt • Akure</li>
                <li>Ibadan • Osogbo</li>
                <li>Asaba • Abeokuta • Ondo</li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-gray-700 mb-3 text-sm">Contact Us</p>
              <ul className="space-y-2 text-xs text-gray-500">
                <li><a href="tel:+2348149769770" className="hover:text-green-600">📞 +234 814 976 9770</a></li>
                <li><a href="https://wa.me/2348149769770" className="hover:text-green-600">💬 WhatsApp</a></li>
                <li><a href="mailto:support@shopperng.com" className="hover:text-green-600">✉️ support@shopperng.com</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs text-gray-400">© 2026 ShopperNG. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
