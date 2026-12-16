import { useState, useMemo } from 'react';
import {
  Search,
  ShoppingCart,
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Package,
  Star,
  User,
} from 'lucide-react';
import { CATEGORIES, INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/products';

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'store' | 'detail' | 'cart' | 'checkout' | 'orders' | 'profile'
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [toast, setToast] = useState('');

  // Profile state
  const [profile, setProfile] = useState({
    fullName: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '+1 (415) 555-0192',
    address: '742 Evergreen Terrace',
    city: 'San Francisco, CA 94107',
    paymentMethod: 'Visa ending in 4242',
    orderNotifications: true,
  });

  // Checkout form state
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: profile.fullName,
    email: profile.email,
    address: profile.address,
    city: profile.city,
  });
  const [formError, setFormError] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const shippingCost = cartSubtotal >= 150 || cartSubtotal === 0 ? 0 : 12;
  const taxAmount = +(cartSubtotal * 0.08).toFixed(2);
  const cartTotal = +(cartSubtotal + shippingCost + taxAmount).toFixed(2);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesStock = !inStockOnly || p.stock > 0;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesStock && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, selectedCategory, inStockOnly, searchQuery, sortBy]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const addToCart = (product) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) {
          showToast(`Maximum available stock (${product.stock}) reached`);
          return prev;
        }
        showToast(`Updated ${product.name} quantity`);
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      showToast(`Added ${product.name} to cart`);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateCartQty = (id, delta) => {
    const product = products.find((p) => p.id === id);
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const nextQty = item.qty + delta;
          if (nextQty <= 0) return null;
          if (product && nextQty > product.stock) {
            showToast(`Only ${product.stock} available in stock`);
            return item;
          }
          return { ...item, qty: nextQty };
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const openProductDetail = (id) => {
    setSelectedProductId(id);
    setActiveTab('detail');
  };

  const openCheckout = () => {
    setCheckoutForm({
      fullName: profile.fullName,
      email: profile.email,
      address: profile.address,
      city: profile.city,
    });
    setActiveTab('checkout');
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, address, city } = checkoutForm;
    if (!fullName.trim() || !email.trim() || !address.trim() || !city.trim()) {
      setFormError('Please fill in all shipping and contact fields.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'Processing',
      customer: fullName.trim(),
      total: cartTotal,
      items: cart.map((c) => ({
        id: c.id,
        name: c.name,
        price: c.price,
        qty: c.qty,
      })),
    };

    setProducts((prev) =>
      prev.map((p) => {
        const ordered = cart.find((c) => c.id === p.id);
        return ordered ? { ...p, stock: Math.max(0, p.stock - ordered.qty) } : p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setFormError('');
    setActiveTab('orders');
    showToast(`Order ${newOrder.id} placed successfully!`);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    showToast('Profile settings saved');
  };

  const renderProductCard = (product) => (
    <div key={product.id} className="product-card">
      <div>
        <div className="product-card-top">
          <span className="cat-pill">{product.category}</span>
          {product.stock > 0 ? (
            <span className="in-pill">In Stock ({product.stock})</span>
          ) : (
            <span className="out-pill">Out of Stock</span>
          )}
        </div>
        <h3
          className="product-title"
          onClick={() => openProductDetail(product.id)}
        >
          {product.name}
        </h3>
        <p className="product-desc">{product.description}</p>
      </div>

      <div className="product-card-footer">
        <div>
          <span className="price">${product.price.toFixed(2)}</span>
          <div
            className="mono-sub"
            style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}
          >
            <Star size={11} fill="#0b5ed7" color="#0b5ed7" />
            <span>{product.rating}</span>
          </div>
        </div>
        <button
          className="btn-primary-sm"
          disabled={product.stock === 0}
          onClick={() => addToCart(product)}
        >
          {product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="app-root">
      {/* Top Brand Bar */}
      <header className="store-topbar">
        <div className="store-brand" onClick={() => setActiveTab('home')}>
          <span className="brand-dot" />
          <strong>APEX STOREFRONT</strong>
          <span className="mono-sub">PHONES, ELECTRONICS &amp; WORKSPACE</span>
        </div>
        <div className="topbar-meta">
          <span className="mono-sub">FREE EXPRESS SHIPPING OVER $150</span>
        </div>
      </header>

      <div className="ecom-shell">
        {/* Subnav */}
        <nav className="ecom-subnav">
          <div className="ecom-subnav-links">
            <button
              className={`ecom-tab ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              Home
            </button>
            <button
              className={`ecom-tab ${activeTab === 'store' ? 'active' : ''}`}
              onClick={() => setActiveTab('store')}
            >
              Store
            </button>
            <button
              className={`ecom-tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              My Orders ({orders.length})
            </button>
            <button
              className={`ecom-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile
            </button>
          </div>

          <div className="ecom-subnav-actions">
            <div className="ecom-search-box">
              <Search size={14} color="#64748b" />
              <input
                type="text"
                placeholder="Search phones, laptops, audio..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'store') setActiveTab('store');
                }}
              />
            </div>
            <button
              className="ecom-cart-btn"
              onClick={() => setActiveTab('cart')}
            >
              <ShoppingCart size={14} />
              <span>Cart ({cartCount})</span>
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="ecom-content">
          {activeTab === 'home' && (
            <>
              <section className="ecom-hero">
                <div>
                  <span className="eyebrow">2026 COLLECTION</span>
                  <h1>Flagship Phones, Electronics &amp; Workspace Gear</h1>
                  <p>
                    Shop the latest smartphones, laptops, 4K displays, studio
                    audio, wearables, and precision peripherals—curated for
                    everyday performance.
                  </p>
                  <div className="hero-actions">
                    <button
                      className="btn-primary"
                      onClick={() => setActiveTab('store')}
                    >
                      Visit Store
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => setActiveTab('orders')}
                    >
                      My Orders
                    </button>
                  </div>
                </div>

                <div className="ecom-hero-highlight-card">
                  <span className="highlight-tag">STOREFRONT GUARANTEES</span>
                  <div className="highlight-metrics">
                    <div>
                      <span className="label">Free Shipping</span>
                      <span className="value">$150+</span>
                    </div>
                    <div>
                      <span className="label">Return Window</span>
                      <span className="value">30 Days</span>
                    </div>
                    <div>
                      <span className="label">Hardware Warranty</span>
                      <span className="value">2 Years</span>
                    </div>
                    <div>
                      <span className="label">Store Products</span>
                      <span className="value">{products.length}</span>
                    </div>
                  </div>
                  <button
                    className="btn-link"
                    onClick={() => setActiveTab('store')}
                  >
                    Browse all {products.length} items &rarr;
                  </button>
                </div>
              </section>

              <div className="section-header">
                <h2>Featured Products</h2>
                <button
                  className="btn-link"
                  onClick={() => setActiveTab('store')}
                >
                  Open Store &rarr;
                </button>
              </div>
              <div className="product-grid">
                {products.slice(0, 4).map(renderProductCard)}
              </div>
            </>
          )}

          {activeTab === 'store' && (
            <div className="catalog-layout">
              <aside className="catalog-filters">
                <h3>Store Filters</h3>
                <div className="filter-group">
                  <label>Category</label>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      className={`filter-pill ${
                        selectedCategory === cat ? 'active' : ''
                      }`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="filter-group">
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                    />
                    <span>In Stock Only</span>
                  </label>
                </div>

                <div className="filter-group">
                  <label htmlFor="sort-select">Sort By</label>
                  <select
                    id="sort-select"
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </aside>

              <div>
                <div className="section-header">
                  <h2>
                    {selectedCategory === 'All'
                      ? 'All Store Products'
                      : selectedCategory}{' '}
                    ({filteredProducts.length})
                  </h2>
                </div>
                {filteredProducts.length === 0 ? (
                  <div className="empty-state">
                    <p>No products match your current filters.</p>
                    <button
                      className="btn-secondary"
                      style={{ marginTop: 12 }}
                      onClick={() => {
                        setSelectedCategory('All');
                        setInStockOnly(false);
                        setSearchQuery('');
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="product-grid">
                    {filteredProducts.map(renderProductCard)}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'detail' && selectedProduct && (
            <div>
              <button
                className="btn-link"
                onClick={() => setActiveTab('store')}
              >
                <ArrowLeft size={14} /> Back to Store
              </button>

              <div className="product-detail-card">
                <div>
                  <div className="product-card-top">
                    <span className="cat-pill">{selectedProduct.category}</span>
                    {selectedProduct.stock > 0 ? (
                      <span className="in-pill">
                        In Stock ({selectedProduct.stock} available)
                      </span>
                    ) : (
                      <span className="out-pill">Out of Stock</span>
                    )}
                  </div>
                  <h1 style={{ fontSize: 30, marginBottom: 12 }}>
                    {selectedProduct.name}
                  </h1>
                  <p className="product-desc" style={{ fontSize: 14 }}>
                    {selectedProduct.description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      marginTop: 20,
                    }}
                  >
                    <span className="price" style={{ fontSize: 24 }}>
                      ${selectedProduct.price.toFixed(2)}
                    </span>
                    <button
                      className="btn-primary"
                      disabled={selectedProduct.stock === 0}
                      onClick={() => addToCart(selectedProduct)}
                    >
                      {selectedProduct.stock === 0
                        ? 'Currently Unavailable'
                        : 'Add to Cart'}
                    </button>
                  </div>
                </div>

                <div className="spec-panel">
                  <span className="eyebrow">TECHNICAL SPECIFICATIONS</span>
                  {Object.entries(selectedProduct.specs).map(([k, v]) => (
                    <div key={k} className="spec-row">
                      <span style={{ color: '#64748b' }}>{k}</span>
                      <strong className="mono">{v}</strong>
                    </div>
                  ))}
                  <div className="spec-row highlight">
                    <span>Customer Rating</span>
                    <strong className="mono">{selectedProduct.rating} / 5.0</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cart' && (
            <div>
              <div className="section-header">
                <h2>Shopping Cart ({cartCount} items)</h2>
              </div>

              {cart.length === 0 ? (
                <div className="empty-state">
                  <p>Your cart is currently empty.</p>
                  <button
                    className="btn-primary"
                    style={{ marginTop: 14 }}
                    onClick={() => setActiveTab('store')}
                  >
                    Explore Store
                  </button>
                </div>
              ) : (
                <div className="cart-layout">
                  <div>
                    {cart.map((item) => (
                      <div key={item.id} className="cart-row">
                        <div>
                          <strong
                            style={{ cursor: 'pointer' }}
                            onClick={() => openProductDetail(item.id)}
                          >
                            {item.name}
                          </strong>
                          <div className="mono-sub">
                            ${item.price.toFixed(2)} each
                          </div>
                        </div>

                        <div className="qty-controls">
                          <button
                            className="icon-btn"
                            onClick={() => updateCartQty(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="mono">{item.qty}</span>
                          <button
                            className="icon-btn"
                            onClick={() => updateCartQty(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                          <span
                            className="mono"
                            style={{ minWidth: 72, textAlign: 'right', fontWeight: 700 }}
                          >
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                          <button
                            className="icon-btn"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} color="#dc2626" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary">
                    <h3 style={{ marginBottom: 14 }}>Order Summary</h3>
                    <div className="summary-line">
                      <span>Subtotal</span>
                      <span className="mono">${cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-line">
                      <span>Shipping</span>
                      <span className="mono">
                        {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="summary-line">
                      <span>Estimated Tax (8%)</span>
                      <span className="mono">${taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="summary-total">
                      <span>Total</span>
                      <span className="mono">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={openCheckout}
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'checkout' && (
            <div>
              <button
                className="btn-link"
                onClick={() => setActiveTab('cart')}
              >
                <ArrowLeft size={14} /> Back to Cart
              </button>
              <h2 style={{ margin: '14px 0 20px' }}>Checkout</h2>

              <div className="cart-layout">
                <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
                  {formError && <div className="form-error">{formError}</div>}
                  <label>
                    Full Name
                    <input
                      type="text"
                      placeholder="Alex Rivera"
                      value={checkoutForm.fullName}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, fullName: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Email Address
                    <input
                      type="email"
                      placeholder="alex@example.com"
                      value={checkoutForm.email}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, email: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Shipping Address
                    <input
                      type="text"
                      placeholder="742 Evergreen Terrace"
                      value={checkoutForm.address}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, address: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    City &amp; Postal Code
                    <input
                      type="text"
                      placeholder="San Francisco, CA 94107"
                      value={checkoutForm.city}
                      onChange={(e) =>
                        setCheckoutForm({ ...checkoutForm, city: e.target.value })
                      }
                    />
                  </label>
                  <button type="submit" className="btn-primary">
                    <CheckCircle2 size={15} />
                    Place Order (${cartTotal.toFixed(2)})
                  </button>
                </form>

                <div className="cart-summary">
                  <h3 style={{ marginBottom: 12 }}>Items ({cartCount})</h3>
                  {cart.map((item) => (
                    <div key={item.id} className="summary-line">
                      <span>
                        {item.name} &times; {item.qty}
                      </span>
                      <span className="mono">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="summary-total">
                    <span>Total</span>
                    <span className="mono">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="section-header">
                <h2>My Orders</h2>
              </div>
              {orders.length === 0 ? (
                <div className="empty-state">
                  <p>You haven't placed any orders yet.</p>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="order-row-card">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Package size={16} color="#0b5ed7" />
                        <strong className="mono">{order.id}</strong>
                        <span className="status-badge">{order.status}</span>
                      </div>
                      <div className="mono-sub" style={{ marginTop: 4 }}>
                        {order.date} &bull; {order.customer} &bull;{' '}
                        {order.items.map((i) => `${i.name} (×${i.qty})`).join(', ')}
                      </div>
                    </div>
                    <strong className="mono">${order.total.toFixed(2)}</strong>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <div className="section-header">
                <h2>My Profile</h2>
              </div>
              <div className="cart-layout">
                <form className="checkout-form" onSubmit={handleProfileSave}>
                  <label>
                    Full Name
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) =>
                        setProfile({ ...profile, fullName: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Email Address
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Phone Number
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) =>
                        setProfile({ ...profile, phone: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Default Shipping Address
                    <input
                      type="text"
                      value={profile.address}
                      onChange={(e) =>
                        setProfile({ ...profile, address: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    City &amp; Postal Code
                    <input
                      type="text"
                      value={profile.city}
                      onChange={(e) =>
                        setProfile({ ...profile, city: e.target.value })
                      }
                    />
                  </label>
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={profile.orderNotifications}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          orderNotifications: e.target.checked,
                        })
                      }
                    />
                    <span>Email me order &amp; shipping updates</span>
                  </label>
                  <button type="submit" className="btn-primary">
                    Save Profile
                  </button>
                </form>

                <div className="cart-summary">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <User size={18} color="#0b5ed7" />
                    <h3>Account Summary</h3>
                  </div>
                  <div className="summary-line">
                    <span>Member</span>
                    <strong>{profile.fullName}</strong>
                  </div>
                  <div className="summary-line">
                    <span>Total Orders</span>
                    <span className="mono">{orders.length}</span>
                  </div>
                  <div className="summary-line">
                    <span>Default Payment</span>
                    <span className="mono">{profile.paymentMethod}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {toast && <div className="store-toast">{toast}</div>}
    </div>
  );
}
