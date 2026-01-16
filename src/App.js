import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Package, LogOut, Settings } from 'lucide-react';

// Mock data - replace with Supabase in production
const INITIAL_PRODUCT = {
  id: 1,
  name: 'Bunad Hundehalsbånd',
  description: 'Eksklusivt hundehalsbånd inspirert av tradisjonelle norske bunadsmønstre. Håndlaget med høy kvalitet og oppmerksomhet på detaljer.',
  price: 599,
  currency: 'NOK',
  image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
  stock: 15,
  sizes: ['S', 'M', 'L']
};

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('home');
  const [cart, setCart] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');

  // Load cart from memory
  useEffect(() => {
    const savedCart = [];
    setCart(savedCart);
  }, []);

  const addToCart = () => {
    const item = {
      ...INITIAL_PRODUCT,
      selectedSize,
      cartId: Date.now()
    };
    setCart([...cart, item]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  const handleLogin = (email, password) => {
    // Mock login - integrate Supabase Auth here
    setUser({ email, name: 'Bruker' });
    setView('home');
  };

  const handleRegister = (email, password, name) => {
    // Mock register - integrate Supabase Auth here
    setUser({ email, name });
    setView('home');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => setView('home')} className="text-2xl font-bold text-red-800">
                Bunad Kolleksjon
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => setView('home')} className="text-gray-700 hover:text-red-800">
                Hjem
              </button>
              <button onClick={() => setView('products')} className="text-gray-700 hover:text-red-800">
                Produkter
              </button>
              {user && (
                <button onClick={() => setView('orders')} className="text-gray-700 hover:text-red-800">
                  Mine Ordrer
                </button>
              )}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setView('cart')}
                className="relative p-2 text-gray-700 hover:text-red-800"
              >
                <ShoppingCart className="w-6 h-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
              {user ? (
                <div className="flex items-center space-x-2">
                  <button onClick={() => setView('account')} className="p-2 text-gray-700 hover:text-red-800">
                    <User className="w-6 h-6" />
                  </button>
                  <button onClick={handleLogout} className="p-2 text-gray-700 hover:text-red-800">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setView('login')}
                  className="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900"
                >
                  Logg inn
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => { setView('home'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-700">
                Hjem
              </button>
              <button onClick={() => { setView('products'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-700">
                Produkter
              </button>
              {user && (
                <button onClick={() => { setView('orders'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-700">
                  Mine Ordrer
                </button>
              )}
              <button onClick={() => { setView('cart'); setMobileMenuOpen(false); }} className="block w-full text-left text-gray-700">
                Handlekurv ({cart.length})
              </button>
              {!user && (
                <button onClick={() => { setView('login'); setMobileMenuOpen(false); }} className="block w-full text-left text-red-800 font-semibold">
                  Logg inn
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'home' && <HomeView setView={setView} />}
        {view === 'products' && <ProductsView product={INITIAL_PRODUCT} addToCart={addToCart} selectedSize={selectedSize} setSelectedSize={setSelectedSize} />}
        {view === 'cart' && <CartView cart={cart} removeFromCart={removeFromCart} getTotalPrice={getTotalPrice} setView={setView} user={user} />}
        {view === 'login' && <LoginView handleLogin={handleLogin} setView={setView} />}
        {view === 'register' && <RegisterView handleRegister={handleRegister} setView={setView} />}
        {view === 'account' && <AccountView user={user} setView={setView} />}
        {view === 'orders' && <OrdersView user={user} />}
        {view === 'checkout' && <CheckoutView cart={cart} getTotalPrice={getTotalPrice} setCart={setCart} setView={setView} />}
      </main>
    </div>
  );
}

function HomeView({ setView }) {
  return (
    <div>
      <div className="relative h-96 rounded-xl overflow-hidden mb-12">
        <img
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1200&q=80"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-transparent flex items-center">
          <div className="px-8 max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-4">
              Norsk Tradisjon Møter Hundekjærlighet
            </h1>
            <p className="text-xl text-white mb-6">
              Eksklusivt hundehalsbånd inspirert av tradisjonelle bunadsmønstre
            </p>
            <button
              onClick={() => setView('products')}
              className="bg-white text-red-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Se Produktet
            </button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="text-center p-6">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-red-800" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Håndlaget Kvalitet</h3>
          <p className="text-gray-600">Hvert halsbånd er laget med omhu og tradisjonelt håndverk</p>
        </div>
        <div className="text-center p-6">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Settings className="w-8 h-8 text-red-800" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Tilpassbar</h3>
          <p className="text-gray-600">Tilgjengelig i flere størrelser for alle raser</p>
        </div>
        <div className="text-center p-6">
          <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingCart className="w-8 h-8 text-red-800" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Rask Levering</h3>
          <p className="text-gray-600">Gratis frakt over 500 kr</p>
        </div>
      </div>
    </div>
  );
}

function ProductsView({ product, addToCart, selectedSize, setSelectedSize }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="grid md:grid-cols-2 gap-8 p-8">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-lg"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-bold text-red-800 mb-4">
            {product.price} {product.currency}
          </p>
          <p className="text-gray-600 mb-6">{product.description}</p>
          
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Velg Størrelse
            </label>
            <div className="flex space-x-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-lg font-semibold transition ${
                    selectedSize === size
                      ? 'bg-red-800 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-6">
            {product.stock} stk på lager
          </p>

          <button
            onClick={addToCart}
            className="w-full bg-red-800 text-white py-4 rounded-lg font-semibold hover:bg-red-900 transition"
          >
            Legg til i Handlekurv
          </button>
        </div>
      </div>
    </div>
  );
}

function CartView({ cart, removeFromCart, getTotalPrice, setView, user }) {
  if (cart.length === 0) {
    return (
      <div className="text-center py-16">
        <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">Handlekurven er tom</h2>
        <p className="text-gray-500 mb-6">Legg til produkter for å fortsette</p>
        <button
          onClick={() => setView('products')}
          className="bg-red-800 text-white px-6 py-3 rounded-lg hover:bg-red-900"
        >
          Se Produkter
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Handlekurv</h1>
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        {cart.map(item => (
          <div key={item.cartId} className="flex items-center justify-between py-4 border-b last:border-b-0">
            <div className="flex items-center space-x-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-600">Størrelse: {item.selectedSize}</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <p className="font-semibold">{item.price} {item.currency}</p>
              <button
                onClick={() => removeFromCart(item.cartId)}
                className="text-red-600 hover:text-red-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xl font-semibold">Totalt:</span>
          <span className="text-2xl font-bold text-red-800">{getTotalPrice()} NOK</span>
        </div>
        <button
          onClick={() => {
            if (!user) {
              setView('login');
            } else {
              setView('checkout');
            }
          }}
          className="w-full bg-red-800 text-white py-4 rounded-lg font-semibold hover:bg-red-900"
        >
          {user ? 'Gå til Kasse' : 'Logg inn for å Fullføre'}
        </button>
      </div>
    </div>
  );
}

function LoginView({ handleLogin, setView }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    handleLogin(email, password);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-2xl font-bold mb-6">Logg Inn</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">E-post</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Passord</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-800 text-white py-3 rounded-lg font-semibold hover:bg-red-900"
          >
            Logg Inn
          </button>
        </form>
        <p className="text-center mt-4 text-gray-600">
          Har du ikke konto?{' '}
          <button onClick={() => setView('register')} className="text-red-800 font-semibold hover:underline">
            Registrer deg her
          </button>
        </p>
      </div>
    </div>
  );
}

function RegisterView({ handleRegister, setView }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    handleRegister(email, password, name);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-2xl font-bold mb-6">Registrer Konto</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Navn</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">E-post</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Passord</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-800 text-white py-3 rounded-lg font-semibold hover:bg-red-900"
          >
            Registrer
          </button>
        </form>
        <p className="text-center mt-4 text-gray-600">
          Har du allerede konto?{' '}
          <button onClick={() => setView('login')} className="text-red-800 font-semibold hover:underline">
            Logg inn her
          </button>
        </p>
      </div>
    </div>
  );
}

function AccountView({ user, setView }) {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Min Konto</h1>
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Kontoinformasjon</h2>
        <div className="space-y-3">
          <div>
            <span className="text-gray-600">Navn:</span>
            <span className="ml-2 font-semibold">{user.name}</span>
          </div>
          <div>
            <span className="text-gray-600">E-post:</span>
            <span className="ml-2 font-semibold">{user.email}</span>
          </div>
        </div>
      </div>
      <button
        onClick={() => setView('orders')}
        className="w-full bg-red-800 text-white py-3 rounded-lg font-semibold hover:bg-red-900"
      >
        Se Mine Ordrer
      </button>
    </div>
  );
}

function OrdersView({ user }) {
  const mockOrders = [
    {
      id: 'ORD-2025-001',
      date: '2025-01-10',
      status: 'Levert',
      total: 599,
      items: [{ name: 'Bunad Hundehalsbånd', size: 'M', quantity: 1 }]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Mine Ordrer</h1>
      {mockOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Du har ingen ordrer ennå</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg">Ordre #{order.id}</h3>
                  <p className="text-sm text-gray-600">{order.date}</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {order.status}
                </span>
              </div>
              {order.items.map((item, idx) => (
                <div key={idx} className="border-t pt-4">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">Størrelse: {item.size}</p>
                </div>
              ))}
              <div className="border-t mt-4 pt-4 flex justify-between items-center">
                <span className="font-semibold">Totalt:</span>
                <span className="text-xl font-bold text-red-800">{order.total} NOK</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CheckoutView({ cart, getTotalPrice, setCart, setView }) {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    phone: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock order placement - integrate Stripe/Vipps here
    alert('Ordre plassert! I produksjon vil dette integreres med Stripe/Vipps.');
    setCart([]);
    setView('orders');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Kasse</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Leveringsinformasjon</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Fullt Navn</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Postnummer</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">By</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Telefon</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-red-800 text-white py-4 rounded-lg font-semibold hover:bg-red-900"
              >
                Betal med Vipps/Stripe
              </button>
            </form>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">Ordresammendrag</h2>
            {cart.map(item => (
              <div key={item.cartId} className="flex justify-between py-3 border-b">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">Størrelse: {item.selectedSize}</p>
                </div>
                <p className="font-semibold">{item.price} NOK</p>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between mb-2">
                <span>Delsum:</span>
                <span>{getTotalPrice()} NOK</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Frakt:</span>
                <span className="text-green-600">Gratis</span>
              </div>
              <div className="flex justify-between text-xl font-bold mt-4 pt-4 border-t">
                <span>Totalt:</span>
                <span className="text-red-800">{getTotalPrice()} NOK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
