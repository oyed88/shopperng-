import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import { CartProvider } from '@/hooks/useCart'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ShopperNG — Shop Smart. Live Better.',
  description: 'Order quality products with fast delivery to Akure, Lagos, Port Harcourt, Abuja, Ondo, Ibadan, Osogbo, Asaba, Abeokuta and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: { borderRadius: '10px', fontSize: '14px' },
              success: { iconTheme: { primary: '#22c55e', secondary: 'white' } },
            }}
          />
        </CartProvider>
      </body>
    </html>
  )
}
