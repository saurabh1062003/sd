import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Link from 'next/link'

export default function Home() {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    const cached = typeof window !== 'undefined' && localStorage.getItem('products')
    if (cached) {
      setProducts(JSON.parse(cached))
    } 
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(val => {
        setProducts(val.products)
        localStorage.setItem('products', JSON.stringify(val.products))
      })
      .catch(console.error)
  }, [])

  const filtered = products.filter(p => {
    const q = query.toLowerCase()
    return p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  })

  return (
    <div>
      <nav id="navbar">
        <div id="logo"><h1><mark style={{color:'brown'}}>Q</mark>kart</h1></div>
        <div id="home"><h1>Home</h1></div>
        <div id="search">
          <input id="searchProduct" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for products..." />
        </div>
        <div id="cartIcon"><Link href="/cart"><a>🛒</a></Link></div>
      </nav>

      <div id="containerBox" style={{paddingTop: 80}}>
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
