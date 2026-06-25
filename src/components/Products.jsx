import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:8080/api/products'

function Products() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const loadProducts = async () => {
    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }

      const data = await response.json()
      setProducts(Array.isArray(data) ? data : [])
      setError('')
    } catch (error) {
      setError('Unable to load products. Make sure the backend is running.')
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('Product name is required')
      return
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: trimmedName }),
      })

      if (!response.ok) {
        throw new Error('Failed to create product')
      }

      const createdProduct = await response.json()

      setProducts((currentProducts) => [...currentProducts, createdProduct])
      setName('')
      setError('')
    } catch (error) {
      setError('Unable to create product. Make sure the backend is running.')
    }
  }

  return (
    <main className="app">
      <h1>Products</h1>

      {error && <p>{error}</p>}

      <form className="product-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Product name"
          aria-label="Product name"
        />

        <button type="submit">Create Product</button>
      </form>

      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </main>
  )
}

export default Products