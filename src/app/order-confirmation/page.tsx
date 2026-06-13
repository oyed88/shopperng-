import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatNaira } from '@/lib/utils'
import Navbar from '@/components/layout/Navbar'

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: { id?: string }
}) {
  const orderId = searchParams.id
  let order = null
  let orderItems = null

  if (orderId) {
    const supabase = createClient()
    const { data } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', orderId)
      .single()
    order = data
    orderItems = data?.order_items
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-semibold mb-2">Order confirmed!</h1>
        <p className="text-gray-500 text-sm mb-6">
          Thanks for your order. We'll send you an SMS and email when it ships.
        </p>

        {order && (
          <div className="card text-left mb-6">
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-500">Order reference</span>
              <span className="font-mono font-medium text-gray-900">{order.id.slice(0, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-500">Deliver to</span>
              <span className="text-right text-gray-900 max-w-[60%]">{order.delivery_address}, {order.city}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold pt-2 border-t border-gray-100">
              <span>Total paid</span>
              <span className="text-brand-500">{formatNaira(order.total)}</span>
            </div>
          </div>
        )}

        <Link href="/shop" className="btn-primary text-sm inline-block">
          Continue shopping
        </Link>
      </div>
    </div>
  )
}
