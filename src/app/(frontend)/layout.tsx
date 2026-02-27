import React from 'react'
import './styles.css'

import { CartProvider } from './context/CartContext'

export const metadata = {
  description: 'A luxury restaurant experience powered by Payload.',
  title: 'Luxury Dining | Exquisite Flavors',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <CartProvider>
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
