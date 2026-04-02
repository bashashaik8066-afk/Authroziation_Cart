import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const { cartItems } = useContext(CartContext)

  const totalCount = cartItems.length

  const logout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div>
        <h2 className="logo">Zara</h2>
        <div className="nav-links">
          <Link to="/">🏠 Home</Link>
          <Link to="/products"> 🛍️Products</Link>

          <Link to="/cart" className="cart-link">
            🛒Cart
            {totalCount > 0 && (
              <span className="cart-count">{totalCount}</span>
            )}
          </Link>
        </div>
      </div>

      <button type="button" onClick={logout} className="logout-btn">
        Logout
      </button>
    </aside>
  )
}

export default Header