import { useState } from 'react'
import './App.css'

const initialProducts = [
  {
    id: 1,
    name: 'Canvas Tote',
    description: 'A roomy everyday bag for errands, books, and weekend markets.',
    price: 28,
    label: 'Carry',
  },
  {
    id: 2,
    name: 'Stoneware Mug',
    description: 'A handmade mug with a matte glaze and a comfortable grip.',
    price: 18,
    label: 'Home',
  },
  {
    id: 3,
    name: 'Linen Notebook',
    description: 'A textured hardcover notebook for lists, sketches, and plans.',
    price: 14,
    label: 'Desk',
  },
  {
    id: 4,
    name: 'Desk Lamp',
    description: 'A compact brass-finish lamp that adds warm light to a workspace.',
    price: 52,
    label: 'Studio',
  },
]

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function App() {
  const [products] = useState(initialProducts)
  const [cartItems, setCartItems] = useState([])

  const addToCart = (productId) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === productId)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { id: productId, quantity: 1 }]
    })
  }

  const updateQuantity = (productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item,
      ),
    )
  }

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
  }

  const cartProducts = cartItems.map((item) => {
    const product = products.find(({ id }) => id === item.id)

    return {
      ...product,
      quantity: item.quantity,
      lineTotal: product.price * item.quantity,
    }
  })

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.lineTotal,
    0,
  )

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Simple React Shopping Cart</p>
          <h1>Track products, update quantities, and see totals live.</h1>
          <p className="hero-text">
            This cart uses only <code>useState</code> for item management.
            Add products from the shelf, adjust quantities in the cart, or
            remove items completely.
          </p>
        </div>

        <div className="hero-card">
          <div>
            <p className="hero-card-label">Live Total</p>
            <strong>{currencyFormatter.format(totalPrice)}</strong>
          </div>

          <div className="item-badge-block">
            <span className="item-badge">{totalItems}</span>
            <p>items in cart</p>
          </div>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="section-head">
            <div>
              <p className="eyebrow">Catalog</p>
              <h2>Available Items</h2>
            </div>
            <p className="section-copy">Add anything here to the cart.</p>
          </div>

          <div className="product-grid">
            {products.map((product) => {
              const cartEntry = cartItems.find((item) => item.id === product.id)

              return (
                <article className="product-card" key={product.id}>
                  <span className="product-label">{product.label}</span>
                  <div className="product-details">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>

                  <div className="product-footer">
                    <div>
                      <strong>{currencyFormatter.format(product.price)}</strong>
                      <p>
                        {cartEntry
                          ? `${cartEntry.quantity} in cart`
                          : 'Not in cart yet'}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => addToCart(product.id)}
                    >
                      Add Item
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <aside className="panel cart-panel">
          <div className="cart-top">
            <div>
              <p className="eyebrow">Shopping Cart</p>
              <h2>Your Selection</h2>
            </div>
            <span className="cart-badge">{totalItems}</span>
          </div>

          <div className="summary-grid">
            <div className="summary-card">
              <span>Item Count</span>
              <strong>{totalItems}</strong>
            </div>
            <div className="summary-card">
              <span>Total Price</span>
              <strong>{currencyFormatter.format(totalPrice)}</strong>
            </div>
          </div>

          {cartProducts.length === 0 ? (
            <div className="empty-state">
              <h3>Your cart is empty</h3>
              <p>Add products from the catalog to see the live count and total.</p>
            </div>
          ) : (
            <ul className="cart-list">
              {cartProducts.map((item) => (
                <li className="cart-item" key={item.id}>
                  <div className="cart-item-row">
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                    </div>
                    <strong>{currencyFormatter.format(item.lineTotal)}</strong>
                  </div>

                  <div className="cart-item-controls">
                    <div className="quantity-controls">
                      <button
                        type="button"
                        className="quantity-button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        -
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="quantity-button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>
    </main>
  )
}

export default App
