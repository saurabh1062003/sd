import { useEffect, useState } from 'react'
import axios from 'axios'

export default function CartPage() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'))
  }, [])

  function removeAt(index) {
    const c = [...cart]
    c.splice(index, 1)
    setCart(c)
    localStorage.setItem('cart', JSON.stringify(c))
  }

  function totalBill() {
    return cart.reduce((sum, p) => sum + Math.ceil(p.price * 80), 0)
  }

  async function placeOrder() {
    // POST to backend orders API (optional). If no backend yet, just alert.
    const API = process.env.NEXT_PUBLIC_API_BASE_URL
    const payload = { items: cart, total: totalBill(), createdAt: new Date().toISOString() }
    if (API && API.includes('https')) {
      try {
        await axios.post(`${API}/items`, payload)
        alert('Order placed (saved in backend)')
        localStorage.removeItem('cart')
        setCart([])
      } catch (err) {
        console.error(err)
        alert('Order failed: ' + (err.message || 'unknown'))
      }
    } else {
      alert('No backend configured. Order payload:\n' + JSON.stringify(payload, null, 2))
    }
  }

  return (
    <div style={{paddingTop:80}}>
      <h2>Your Cart</h2>
      <div id="container">
        {cart.length === 0 ? <p>Your Cart is Empty. Start Shopping</p> : cart.map((product, i) => (
          <div key={i} className="product-info">
            <div id="img1"><img src={product.images[0]} alt={product.title} /></div>
            <h3>{product.title}</h3>
            <div><button onClick={() => removeAt(i)}>Remove</button></div>
          </div>
        ))}
      </div>

      <div id="totalPrice" className="total-price">
        <h2>Total: ₹ {totalBill()}</h2>
        {cart.length > 0 && <button onClick={placeOrder}>Place Order</button>}
      </div>
    </div>
  )
}
