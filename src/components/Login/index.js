import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = e => {
    e.preventDefault()

    if (username === 'basha' && password === 'basha123@gmail.com') {
      Cookies.set('jwt_token', 'dummy_jwt_token', { expires: 1, path: '/' })
      navigate('/products') 
    } else {
      setError('Invalid username or password')
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-card">
        <h2>Welcome</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
        <p className="error">{error}</p>
      </form>
    </div>
  )
}

export default Login