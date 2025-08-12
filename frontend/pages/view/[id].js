import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function ViewPage() {
  const router = useRouter()
  const { id } = router.query
  const [product, setProduct] = useState(null)

  useEffect(() => {
    if (!id) return
    const products = typeof window !== 'undefined' && JSON.parse(localStorage.getItem('products') || 'null')
    const sel = products ? products.find(p => p.id === Number(id)) : null
    if (sel) setProduct(sel)
  }, [id])

  function addToCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    cart.push(product)
    localStorage.setItem('cart', JSON.stringify(cart))
    alert('Product added to cart')
  }

  if (!product) return <div style={{paddingTop:80}}>Loading...</div>

  return (
    <main style={{paddingTop:80}}>
      <div id="prodImage">
        <div id="img"><img src={product.images[0]} alt={product.title} /></div>
        <div id="pricebox">
          <h2>{product.title}</h2>
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Description:</strong> {product.description}</p>
          <p><strong>Price: ₹</strong> {Math.ceil(product.price * 80)}</p>
          <div id="buttonBox">
            <button id="addToCart" onClick={addToCart}>Add to Cart</button>
            <button id="buyNow" onClick={() => { alert('Buy Now — demo only'); }}>Buy Now</button>
          </div>
        </div>
      </div>

      <div style={{marginTop:20}}>
        <h3>Reviews</h3>
        {product.reviews && product.reviews.map((review, idx) => (
          <div key={idx}>
            <div id="ratings">{'❤️'.repeat(review.rating)}{'🖤'.repeat(5 - review.rating)}</div>
            <p id="comment">{review.comment}</p>
            <p id="nam">By <strong>{review.reviewerName}</strong> on {new Date(review.date).toLocaleString()}</p>
            <hr/>
          </div>
        ))}
      </div>

      <div>
        <button onClick={() => router.push('/')}>Back to Home</button>
      </div>
    </main>
  )
}
