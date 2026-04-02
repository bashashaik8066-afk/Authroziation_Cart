import {createContext, useState} from 'react';

export const CartContext = createContext();

const CartProvider = ({children}) =>{
  const [cartItems, setCartItems] = useState([])

  const addToCart = product =>{
    const existing = cartItems.find(item => item.id === product.id)

    if(existing){
      setCartItems(
        cartItems.map(items => (
          {...items, quantity: items.quantity + 1}
        ))
      )
    }
    else{
      setCartItems([...cartItems, {...product , quantity : 1}])
    }
  }

  const removeItem = id =>{
    setCartItems(cartItems.filter(items => items.id !== id))
  }

  const updateQuantity = (id, type) => {
  setCartItems(prevItems =>
    prevItems
      .map(item => {
        if (item.id === id) {
          if (type === 'INC') {
            return { ...item, quantity: item.quantity + 1 }
          }
          if (type === 'DEC') {
            return { ...item, quantity: item.quantity - 1 }
          }
        }
        return item
      })
      .filter(item => item.quantity > 0)
  )
}
  return(
    <CartContext.Provider 
    value = {{cartItems , removeItem , addToCart, updateQuantity}}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider