import {useContext} from 'react'
import {CartContext} from '../../context/CartContext'

const ProductCard = ({productData}) => {
  const {addToCart} = useContext(CartContext)

  return (
    <div className="card">
      <img src={productData.imageUrl} alt={productData.title} />
      <h3>{productData.title}</h3>
      <p>₹{productData.price}</p>

      <button onClick={() => addToCart(productData)}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard