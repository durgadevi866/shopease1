import { useState } from 'react'
import './App.css'

const PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Earbuds',
    price: 1499,
    description: 'Compact earbuds with clear sound and 20-hour battery life.',
  },
  {
    id: 2,
    name: 'Canvas Backpack',
    price: 999,
    description: 'Everyday water-resistant backpack with a laptop sleeve.',
  },
  {
    id: 3,
    name: 'Insulated Bottle',
    price: 649,
    description: 'Stainless steel 750 ml bottle that keeps drinks cold or hot.',
  },
]

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cart, setCart] = useState([])
  const [orderPlaced, setOrderPlaced] = useState(false)

  function addToCart(product) {
    setOrderPlaced(false)
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  function placeOrder() {
    setCart([])
    setOrderPlaced(true)
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: 24, textAlign: 'left' }}>
      <h1>ShopEase</h1>

      <h2>Products</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            style={{ border: '1px solid #ccc', borderRadius: 8, padding: 12 }}
          >
            <strong>{product.name}</strong> — ₹{product.price}
            <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
              <button onClick={() => setSelectedProduct(product)}>View Details</button>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <section style={{ marginTop: 20, padding: 12, border: '1px solid #888', borderRadius: 8 }}>
          <h3>{selectedProduct.name}</h3>
          <p>{selectedProduct.description}</p>
          <p>Price: ₹{selectedProduct.price}</p>
          <button onClick={() => setSelectedProduct(null)}>Close</button>
        </section>
      )}

      <section style={{ marginTop: 24 }}>
        <h2>Shopping Cart ({cart.reduce((sum, item) => sum + item.qty, 0)})</h2>
        {cart.length === 0 ? (
          <p>{orderPlaced ? 'Order placed successfully!' : 'Your cart is empty.'}</p>
        ) : (
          <>
            <ul>
              {cart.map((item) => (
                <li key={item.id} style={{ marginBottom: 6 }}>
                  {item.name} × {item.qty} = ₹{item.price * item.qty}{' '}
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </li>
              ))}
            </ul>
            <p><strong>Total: ₹{total}</strong></p>
            <button onClick={placeOrder}>Checkout &amp; Place Order</button>
          </>
        )}
      </section>
    </main>
  )
}

export default App
