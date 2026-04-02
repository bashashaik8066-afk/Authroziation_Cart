import {useState} from 'react'

const Checkout = () => {
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = e => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const validate = () => {
    let err = {}

    if (form.name.trim() === '') {
      err.name = 'Name required'
    }

    if (form.address.trim() === '') {
      err.address = 'Address required'
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      err.phone = 'Enter valid 10 digit number'
    }

    return err
  }

  const handleSubmit = e => {
    e.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length === 0) {
      alert('Order Placed Successfully 🎉')
    } else {
      setErrors(validationErrors)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <h2>Checkout</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />
      <p>{errors.name}</p>

      <textarea
        name="address"
        placeholder="Address"
        onChange={handleChange}
      />
      <p>{errors.address}</p>

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
      />
      <p>{errors.phone}</p>

      <button type="submit">Place Order</button>
    </form>
  )
}

export default Checkout