import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">

        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Return & Refund Policy</h1>
          <p className="text-sm text-gray-500">Last updated: June 2026</p>
        </div>

        <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-8 flex gap-3">
          <span className="text-2xl">🛡️</span>
          <div>
            <p className="font-medium text-green-800 text-sm">ShopperNG Buyer Protection</p>
            <p className="text-sm text-green-700 mt-0.5">Every order on ShopperNG is covered. If something goes wrong, we'll make it right.</p>
          </div>
        </div>

        <div className="space-y-6">

          <section className="card">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">1</span>
              7-Day Return Window
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              You may return most items within <strong>7 days</strong> of delivery for a full refund or exchange. Items must be unused, in their original packaging, and in the same condition you received them.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-medium text-gray-700 mb-1">✅ Eligible for return</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Wrong item delivered</li>
                  <li>• Damaged or defective item</li>
                  <li>• Item not as described</li>
                  <li>• Missing parts or accessories</li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-medium text-gray-700 mb-1">❌ Not eligible</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li>• Used or opened items</li>
                  <li>• Items without packaging</li>
                  <li>• Change of mind (perishables)</li>
                  <li>• Items returned after 7 days</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">2</span>
              How to Request a Return
            </h2>
            <ol className="space-y-3">
              {[
                { step: 'Contact us within 7 days of delivery via WhatsApp or call our support line with your order reference number.' },
                { step: 'Take clear photos of the item showing the issue and send them to us.' },
                { step: 'Our team will review and approve your return request within 24 hours.' },
                { step: 'Package the item securely and our delivery agent will pick it up from you.' },
                { step: 'Once we receive and inspect the item, your refund will be processed within 3–5 business days.' },
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-600">
                  <span className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">{i + 1}</span>
                  {item.step}
                </li>
              ))}
            </ol>
          </section>

          <section className="card">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">3</span>
              Refund Methods
            </h2>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span>Card payment refund</span><span className="font-medium">5–7 business days</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span>Bank transfer refund</span><span className="font-medium">3–5 business days</span>
              </div>
              <div className="flex justify-between py-2">
                <span>Store credit</span><span className="font-medium text-green-600">Instant</span>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">4</span>
              Category-Specific Policies
            </h2>
            <div className="space-y-3 text-sm">
              {[
                { cat: '📱 Phones & Electronics', policy: '7-day return for defects. Must be in original sealed packaging. IMEI must match.' },
                { cat: '💻 Laptops & Computers', policy: '7-day return for defects. Must include all accessories, charger, and original box.' },
                { cat: '👗 Clothing & Fashion', policy: '7-day return if unworn with tags attached. No returns on underwear or swimwear.' },
                { cat: '🏠 Household Appliances', policy: '7-day return for manufacturing defects only. Installation damage not covered.' },
                { cat: '📚 School & Office Materials', policy: '7-day return if unopened and unused.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className="shrink-0 font-medium w-44">{item.cat}</span>
                  <span className="text-gray-500">{item.policy}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-sm font-bold">5</span>
              Contact Support
            </h2>
            <p className="text-sm text-gray-600 mb-3">Have a return request or question? Reach us through any of these channels:</p>
            <div className="grid grid-cols-2 gap-3">
              <a href="tel:+2348149769770" className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50 transition-colors">
                📞 Call us
              </a>
              <a href="https://wa.me/2348149769770" className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50 transition-colors">
                💬 WhatsApp
              </a>
            </div>
          </section>

        </div>

        <div className="mt-8 text-center">
          <Link href="/shop" className="text-sm text-green-600 hover:text-green-700 font-medium">
            ← Back to shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
