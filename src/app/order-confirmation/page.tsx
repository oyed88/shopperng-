import Link from 'next/link'
import { formatNaira } from '@/lib/utils'
import Navbar from '@/components/layout/Navbar'
import { createClient } from '@supabase/supabase-js'

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>
}) {
  const { id: orderId } = await searchParams
  let order = null

  if (orderId) {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    )
    const { data } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', orderId)
      .single()
    order = data
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold mb-2">Order confirmed!</h1>
        <p className="text-gray-500 text-sm mb-6">Thanks for your order. We'll send you an SMS and email when it ships.</p>
        {order && (
          <div className="bg-white border border-gray-100 rounded-xl p-5 text-left mb-6">
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-500">Order reference</span>
              <span className="font-mono font-medium">{order.id.slice(0, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-500">Deliver to</span>
              <span className="text-right max-w-[60%]">{order.delivery_address}, {order.city}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold pt-2 border-t border-gray-100">
              <span>Total paid</span>
              <span className="text-green-600">{formatNaira(order.total)}</span>
            </div>
          </div>
        )}
        <Link href="/shop" className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg inline-block">
          Continue shopping
        </Link>
      </div>
    </div>
  )
}