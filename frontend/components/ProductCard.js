import Link from 'next/link'

export default function ProductCard({ product }) {
  const priceInINR = Math.ceil(product.price * 80)
  const ratingStars = '⭐'.repeat(Math.round(product.rating))

  return (
    <main>
      <div id="prodImage"><img src={product.images[0]} alt={product.title} /></div>
      <p id="prodName">{product.title}</p>
      <div id="rating"><span id="rating-box">Rating: {ratingStars}</span></div>
      <div id="pricebox">
        <strong>Price:</strong>
        <span id="cost">₹ {priceInINR}</span>
      </div>
      <div><Link href={`/view/${product.id}`}><button id="view">View More</button></Link></div>
    </main>
  )
}
