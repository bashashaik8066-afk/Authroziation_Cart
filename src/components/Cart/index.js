import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import Header from '../Header'
import './index.css'

const Cart = () => {
  const { cartItems, removeItem, updateQuantity } =
    useContext(CartContext)

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  return (
    <>
      <Header />

      <div className="cart">
        <h1>Cart</h1>

        {cartItems.length === 0 ? (
          <p className="empty">Your cart is empty 🛒</p>
        ) : (
          <>
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) =>
                    (e.target.src = 'https://via.placeholder.com/150')
                  }
                />

                <div className="details">
                  <h3>{item.title}</h3>
                  <p>₹{item.price}</p>

                  <div className="qty">
                    <button onClick={() => updateQuantity(item.id, 'DEC')}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, 'INC')}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <h2 className="total">Total: ₹{total}</h2>
          </>
        )}
      </div>
    </>
  )
}

export default Cart