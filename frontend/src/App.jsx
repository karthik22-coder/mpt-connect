import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Chicken Biriyani', category: 'Restaurants', price: 180, icon: '🍛', description: 'Delicious chicken biriyani' },
  { id: 2, name: 'Veg Meals', category: 'Restaurants', price: 100, icon: '🍱', description: 'Fresh and healthy meals' },
  { id: 3, name: 'Fresh Pizza', category: 'Restaurants', price: 220, icon: '🍕', description: 'Hot and cheesy pizza' },
  { id: 4, name: 'Paracetamol', category: 'Medical', price: 20, icon: '💊', description: 'Everyday medical essential' },
  { id: 5, name: 'First Aid Kit', category: 'Medical', price: 150, icon: '🩹', description: 'Essential first aid supplies' },
  { id: 6, name: 'Vitamin Tablets', category: 'Medical', price: 120, icon: '💊', description: 'Daily vitamin supplements' },
]

function App() {
  const [category, setCategory] = useState('All')
   const handleAuth = async (event) => {
  event.preventDefault()
  setAuthMessage('')

  const endpoint =
    authMode === 'login' ? 'login' : 'register'

  const payload =
    authMode === 'login'
      ? {
          identifier: authForm.identifier,
          password: authForm.password
        }
      : {
          full_name: authForm.full_name,
          email: authForm.identifier.includes('@')
            ? authForm.identifier
            : null,
          phone: authForm.phone || (
            authForm.identifier.includes('@')
              ? null
              : authForm.identifier
          ),
          password: authForm.password
        }

  try {
    const response = await fetch(
      `http://localhost:5000/api/auth/${endpoint}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Authentication failed')
    }

    setUser(data.user)
    setAuthMessage(data.message)
    setIsAuthOpen(false)

    setAuthForm({
      full_name: '',
      identifier: '',
      password: '',
      phone: ''
    })

  } catch (error) {
    setAuthMessage(error.message)
  }
} 
 const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])

  const [isCartOpen, setIsCartOpen] = useState(false)
const [isAuthOpen, setIsAuthOpen] = useState(false)
const [authMode, setAuthMode] = useState('login')
const [user, setUser] = useState(null)
const [authForm, setAuthForm] = useState({
  full_name: '',
  identifier: '',
  password: '',
  phone: ''
})
const [authMessage, setAuthMessage] = useState('')
  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id)

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...currentCart, { ...product, quantity: 1 }]
    })
  }

  const changeQuantity = (id, amount) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id))
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="logo">MPT <span>Connect</span></a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
        </nav><div className="nav-actions">
  {user ? (
    <>
      <span>Hi, {user.full_name}</span>
      <button onClick={() => setUser(null)}>Logout</button>
    </>
  ) : (
    <button
      className="auth-button"
      onClick={() => {
        setAuthMode('login')
        setAuthMessage('')
        setIsAuthOpen(true)
      }}
    >
      Login / Sign Up
    </button>
  )}

</div>
        <button 
className="cart-button" onClick={() => setIsCartOpen(true)}>
          🛒 My Cart <span className="cart-count">{cartCount}</span>
        </button>      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">WELCOME TO MPT CONNECT</span>
            <h1>
              Everything You Need,
              <br />
              <span>Just One Click Away.</span>
            </h1>
            <p>
              Discover restaurants, order delicious food and find medical
              essentials in one convenient place.
            </p>
            <a href="#products" className="hero-button">
              Explore Now <span>→</span>
            </a>
          </div>

          <div className="hero-visual">
            <div className="hero-emoji">🛍️</div>
            <div className="floating-card food-float">🍕 Delicious Food</div>
            <div className="floating-card medical-float">💊 Medical Essentials</div>
          </div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading">
            <span className="section-tag">EXPLORE</span>
            <h2>Explore Categories</h2>
            <p>Choose what you need today</p>
          </div>

          <div className="category-grid">
            <button
              className="category-card restaurant-card"
              onClick={() => {
                setCategory('Restaurants')
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="category-icon">🍽️</span>
              <h3>Restaurants</h3>
              <p>Discover delicious food from your favourite places.</p>
              <span className="category-link">Explore Food →</span>
            </button>

            <button
              className="category-card medical-card"
              onClick={() => {
                setCategory('Medical')
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span className="category-icon">💊</span>
              <h3>Medical</h3>
              <p>Find your healthcare and medical essentials.</p>
              <span className="category-link">Explore Medical →</span>
            </button>
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <span className="section-tag">OUR COLLECTION</span>
            <h2>Explore Products</h2>
            <p>Find what you are looking for</p>
          </div>

          <div className="product-toolbar">
            <input
              type="text"
              placeholder="🔍 Search food or medical products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div className="filter-buttons">
              {['All', 'Restaurants', 'Medical'].map((item) => (
                <button
                  key={item}
                  className={category === item ? 'filter-button active' : 'filter-button'}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">{product.icon}</div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-bottom">
                    <strong>₹{product.price}</strong>
                    <button onClick={() => addToCart(product)}>
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="no-products">No products found. Try another search.</p>
          )}
        </section>
      </main>

      <footer className="footer">
        <h2>MPT <span>Connect</span></h2>
        <p>Food, medical essentials and convenience — all in one place.</p>
        <p className="copyright">© 2026 MPT Connect. All rights reserved.</p>
      </footer>

           {isAuthOpen && (
        <div className="auth-overlay">
          <div className="auth-modal">
            <button
              className="auth-close"
              onClick={() => setIsAuthOpen(false)}
            >
              ×
            </button>

            <h2>{authMode === 'login' ? 'Welcome Back!' : 'Create Account'}</h2>
            <p>
              {authMode === 'login'
                ? 'Login to continue with MPT Connect'
                : 'Join MPT Connect today'}
            </p>

            <form onSubmit={handleAuth}>
              {authMode === 'register' && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authForm.full_name}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, full_name: e.target.value })
                  }
                  required
                />
              )}

              <input
                type="text"
                placeholder="Email or Phone Number"
                value={authForm.identifier}
                onChange={(e) =>
                  setAuthForm({ ...authForm, identifier: e.target.value })
                }
                required
              />

              <input
                type="password"
                placeholder="Password (minimum 8 characters)"
                value={authForm.password}
                onChange={(e) =>
                  setAuthForm({ ...authForm, password: e.target.value })
                }
                minLength={authMode === 'register' ? 8 : undefined}
                required
              />

              {authMessage && <p className="auth-message">{authMessage}</p>}

              <button type="submit" className="auth-submit">
                {authMode === 'login' ? 'Login' : 'Create Account'}
              </button>
            </form>

            <p className="auth-switch">
              {authMode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login')
                  setAuthMessage('')
                }}
              >
                {authMode === 'login' ? ' Sign Up' : ' Login'}
              </button>
            </p>
          </div>
        </div>
      )}
 {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <aside className="cart-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cart-header">
              <div>
                <span className="section-tag">YOUR SHOPPING</span>
                <h2>My Cart ({cartCount})</h2>
              </div>
              <button className="close-cart" onClick={() => setIsCartOpen(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>🛒</div>
                <h3>Your cart is empty!</h3>
                <p>Explore our products and add something you like.</p>
                <button onClick={() => setIsCartOpen(false)}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-icon">{item.icon}</div>

                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p>₹{item.price} each</p>
                        <div className="quantity-controls">
                          <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                        </div>
                      </div>

                      <div className="cart-item-end">
                        <strong>₹{item.price * item.quantity}</strong>
                        <button
                          className="remove-button"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>₹{cartTotal}</strong></div>
                  <div><span>Delivery</span><strong>Calculated later</strong></div>
                  <div className="cart-total">
                    <span>Total</span><strong>₹{cartTotal}</strong>
                  </div>
                  <button
                    className="checkout-button"
                    onClick={() => alert('Checkout will be developed in our next phase!')}
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
