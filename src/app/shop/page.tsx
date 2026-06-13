import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/components/shop/ProductCard'
import { Product } from '@/types'

export const revalidate = 60

export default async function ShopPage({
  searchParams,
}: {
  searchParams: { search?: string; cat?: string }
}) {
  const supabase = await createClient()
  const search = searchParams.search || ''
  const cat = searchParams.cat || ''

  let query = supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (cat) query = query.eq('category', cat)
  if (search) query = query.ilike('name', `%${search}%`)

  const { data: products } = await query
  const items: Product[] = products ?? []

  const categoryLabels: Record<string, string> = {
    phones: 'Phones & Accessories',
    laptops: 'Laptops & Computers',
    electronics: 'Electronics',
    household: 'Household & Kitchen',
    clothing: 'Clothing & Fashion',
    health_beauty: 'Health & Beauty',
    food_grocery: 'Food & Grocery',
    auto_accessories: 'Auto Accessories',
    office_equipment: 'Office & School',
    school_materials: 'School Materials',
  }

  const title = search
    ? `Results for "${search}"`
    : cat
    ? categoryLabels[cat] || cat
    : 'All Products'

  return (
    <div>
      {/* Hero banner */}
      {!search && !cat && (
        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-xl p-6 mb-6 text-white">
          <p className="text-sm opacity-80 mb-1">Welcome to ShopperNG</p>
          <h1 className="text-2xl font-bold mb-2">Shop Smart. Live Better.</h1>
          <p className="text-sm opacity-80">Fast delivery across 9 Nigerian cities • 300+ products • Secure payments</p>
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-400">{items.length} items found</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-sm">No products found. Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {items.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
