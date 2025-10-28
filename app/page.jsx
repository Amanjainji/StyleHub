"use client"

import { useState } from "react"
import { ShoppingCart, X, Plus, Minus, Menu, Package, Users, Mail } from "lucide-react"

const PRODUCTS = [
  { id: 1, name: "Premium Leather Jacket", price: 1999.99, image: "/premium-leather-jacket.jpg", category: "Outerwear" },
  { id: 2, name: "White Sneakers", price: 899.99, image: "/white-sneakers-shoes.jpg", category: "Shoes" },
  { id: 3, name: "Slim Fit Blue Jeans", price: 789.99, image: "/slim-fit-blue-jeans.png", category: "Pants" },
  { id: 4, name: "Cotton T-Shirt", price: 299.99, image: "/cotton-t-shirt.jpg", category: "Tops" },
  { id: 5, name: "Wool Sweater", price: 199.99, image: "/cozy-wool-sweater.png", category: "Tops" },
  { id: 6, name: "Casual Shorts", price: 499.99, image: "/casual-shorts.jpg", category: "Pants" },
  { id: 7, name: "Leather Belt", price: 399.99, image: "/leather-belt.png", category: "Accessories" },
  { id: 8, name: "Canvas Backpack", price: 899.99, image: "/canvas-backpack.png", category: "Accessories" },
  { id: 9, name: "Shirt", price: 299.99, image: "/shirt.png", category: "Tops" },
]

export default function Page() {
  const [cartItems, setCartItems] = useState([])
  const [showCheckout, setShowCheckout] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCartItems((prev) => prev.map((item) => (item.id === productId ? { ...item, quantity } : item)))
    }
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleCompleteOrder = (e) => {
    e.preventDefault()
    setOrderComplete(true)
    setTimeout(() => {
      setCartItems([])
      setShowCheckout(false)
      setOrderComplete(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 to-orange-50 flex flex-col">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-8">
              <h1 className="text-3xl font-bold text-amber-900">StyleHub</h1>
              <div className="hidden md:flex gap-6">
                <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-amber-600 transition-colors">
                  <Package className="w-5 h-5" />
                  <span>Products</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-amber-600 transition-colors">
                  <Users className="w-5 h-5" />
                  <span>About</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-amber-600 transition-colors">
                  <Mail className="w-5 h-5" />
                  <span>Contact</span>
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full">
                <ShoppingCart className="w-5 h-5 text-amber-900" />
                <span className="font-semibold text-amber-900">{cartCount}</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-amber-900 hover:text-amber-700"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2 border-t pt-4">
              <a href="#" className="block text-gray-700 hover:text-amber-600 py-2">
                Products
              </a>
              <a href="#" className="block text-gray-700 hover:text-amber-600 py-2">
                About
              </a>
              <a href="#" className="block text-gray-700 hover:text-amber-600 py-2">
                Contact
              </a>
            </div>
          )}
        </div>
      </nav>

      <div className="relative h-80 md:h-96 overflow-hidden">
        <img src="/hero-banner.png" alt="StyleHub Banner" className="w-full h-full" />
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Welcome to StyleHub</h2>
            <p className="text-lg md:text-xl">Discover Premium Fashion & Accessories</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 grow w-full">
        {!showCheckout ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Products Section */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-amber-900 mb-6">Featured Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-4">
                      <p className="text-sm text-amber-600 font-medium">{product.category}</p>
                      <h3 className="text-lg font-semibold text-gray-800 mt-1">{product.name}</h3>
                      <p className="text-2xl font-bold text-amber-900 mt-2">Rs. {product.price.toFixed(2)}</p>
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full mt-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h3 className="text-xl font-bold text-amber-900 mb-4">Shopping Cart</h3>

                {cartItems.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                ) : (
                  <>
                    <div className="space-y-4 max-h-96 overflow-y-auto mb-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="border-b pb-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-gray-800 text-sm">{item.name}</h4>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-amber-600 font-semibold mb-2">
                            Rs. {(item.price * item.quantity).toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="bg-gray-200 hover:bg-gray-300 p-1 rounded"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="flex-1 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="bg-gray-200 hover:bg-gray-300 p-1 rounded"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4 space-y-2 mb-4">
                      <div className="flex justify-between text-gray-700">
                        <span>Subtotal:</span>
                        <span>Rs. {cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Shipping:</span>
                        <span>Rs. 10.00</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold text-amber-900 pt-2 border-t">
                        <span>Total:</span>
                        <span>Rs. {(cartTotal + 10).toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowCheckout(true)}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                    >
                      Proceed to Checkout
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Checkout Section */
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => setShowCheckout(false)}
              className="mb-6 text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-2"
            >
              ← Back to Shopping
            </button>

            {orderComplete ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">✓</div>
                <h2 className="text-3xl font-bold text-amber-900 mb-2">Order Complete!</h2>
                <p className="text-gray-600 mb-6">Thank you for your purchase. Your order has been confirmed.</p>
                <p className="text-sm text-gray-500">Redirecting to store...</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-amber-900 mb-6">Checkout</h2>

                <form onSubmit={handleCompleteOrder} className="space-y-6">
                  {/* Shipping Info */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Shipping Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="First Name"
                        required
                        className="col-span-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="Last Name"
                        required
                        className="col-span-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        required
                        className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="Address"
                        required
                        className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="City"
                        required
                        className="col-span-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="ZIP Code"
                        required
                        className="col-span-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Information</h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Card Number"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          required
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          required
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-amber-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3">Order Summary</h3>
                    <div className="space-y-2 text-sm mb-3">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex justify-between text-gray-700">
                          <span>
                            {item.name} x{item.quantity}
                          </span>
                          <span>Rs. {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-3 space-y-1">
                      <div className="flex justify-between text-gray-700">
                        <span>Subtotal:</span>
                        <span>Rs. {cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Shipping:</span>
                        <span>Rs. 10.00</span>
                      </div>
                      <div className="flex justify-between font-bold text-amber-900 text-lg">
                        <span>Total:</span>
                        <span>Rs. {(cartTotal + 10).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors text-lg"
                  >
                    Complete Order
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="bg-amber-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* About */}
            <div>
              <h3 className="text-xl font-bold mb-4">StyleHub</h3>
              <p className="text-amber-100">
                Your destination for premium fashion and accessories. Quality, style, and affordability in one place.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-amber-100">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Shop
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-amber-100">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-amber-100">
                <li>Email: info@stylehub.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: 123 Fashion St, NY 10001</li>
                <li className="pt-2">Follow us on social media</li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-amber-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-amber-100 text-sm">
              <p>&copy; 2025 StyleHub. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
