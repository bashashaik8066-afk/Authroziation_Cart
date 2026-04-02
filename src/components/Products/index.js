import { useEffect, useState, useContext } from 'react'
import Header from '../Header'
import { CartContext } from '../../context/CartContext'
import Pagination from '../Pagination'
import './index.css'

const Products = () => {
  const [products, setProducts] = useState([])
  const [page, setPage] = useState(1)

  const { addToCart } = useContext(CartContext)

  const limit = 8

  useEffect(() => {
    const getProducts = async () => {
      const offset = (page - 1) * limit

      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${offset}`
      )

      const data = await response.json()

      if (response.ok) {
        setProducts(data.products)
      }
    }

    getProducts()
  }, [page])

  return (
    <>
      <Header />

      <div className="products-page">
        <div className="products-header">
          <h1>Explore Products</h1>
          <p>Choose your favorite items and add them to cart.</p>
        </div>

        <div className="products-container">
          {products.map(p => (
            <div key={p.id} className="card">
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p>₹{p.price}</p>

              <button
                type="button"
                onClick={() =>
                  addToCart({
                    ...p,
                    image: p.thumbnail,
                  })
                }
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="pagination-wrap">
          <Pagination
            page={page}
            setPage={setPage}
            hasMore={products.length === limit}
          />
        </div>
      </div>
    </>
  )
}

export default Products