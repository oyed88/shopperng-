import { NextRequest, NextResponse } from 'next/server'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      customer_name, customer_email, customer_phone,
      delivery_address, city, state,
      payment_method, payment_reference,
      items, total, shipping_fee,
    } = body

    if (!customer_name || !customer_email || !items?.length) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const supabase = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_name, customer_email, customer_phone,
        delivery_address, city,
        state: state || city,
        payment_method,
        payment_reference: payment_reference || null,
        status: payment_method === 'card' && payment_reference ? 'processing' : 'pending',
        total, shipping_fee,
      })
      .select()
      .single()

    if (orderError) throw orderError

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(
        items.map((item: { product_id: string; product_name: string; product_price: number; quantity: number }) => ({
          order_id: order.id,
          product_id: item.product_id,
          product_name: item.product_name,
          product_price: item.product_price,
          quantity: item.quantity,
        }))
      )

    if (itemsError) throw itemsError

    return NextResponse.json({ orderId: order.id }, { status: 201 })
  } catch (error: unknown) {
    console.error('Order creation error:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
