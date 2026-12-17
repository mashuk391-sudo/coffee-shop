import { useState, useMemo, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
  Coffee,
  Filter,
  Star,
  MapPin,
  Flame,
  ArrowLeft,
  Check,
  Heart,
} from "lucide-react";
import { products, categories, roastLevels, type Product } from "./data/products";

interface CartItem {
  product: Product;
  quantity: number;
}

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRoast, setSelectedRoast] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckout, setIsCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.notes.some((note) =>
          note.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesRoast =
        selectedRoast === "All" || product.roast === selectedRoast;
      return matchesSearch && matchesCategory && matchesRoast;
    });
  }, [searchQuery, selectedCategory, selectedRoast]);

  // Cart functions
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Checkout
  const handleCheckout = () => {
    setIsCheckout(true);
    setIsCartOpen(false);
    setCheckoutStep(1);
  };

  const completeOrder = () => {
    setOrderComplete(true);
    setCart([]);
    setTimeout(() => {
      setIsCheckout(false);
      setOrderComplete(false);
      setCheckoutStep(1);
    }, 3000);
  };

  // Close modals on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProduct(null);
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-warm-50/90 backdrop-blur-md border-b border-warm-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-warm-800 rounded-full flex items-center justify-center">
                <Coffee className="w-5 h-5 text-cream" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-warm-900 tracking-tight">
                  Ember & Bloom
                </h1>
                <p className="text-[10px] sm:text-xs text-warm-500 tracking-widest uppercase -mt-0.5">
                  Specialty Coffee
                </p>
              </div>
            </div>

            {/* Search - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
                <input
                  type="text"
                  placeholder="Search coffees, origins, flavors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-warm-200 rounded-full text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-200 transition-all placeholder:text-warm-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="w-4 h-4 text-warm-400 hover:text-warm-600" />
                  </button>
                )}
              </div>
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 sm:p-3 bg-warm-100 hover:bg-warm-200 rounded-full transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-warm-800" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-warm-800 text-cream text-xs rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Search - Mobile */}
          <div className="md:hidden pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
              <input
                type="text"
                placeholder="Search coffees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-warm-200 rounded-full text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-200 transition-all placeholder:text-warm-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-warm-400 hover:text-warm-600" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-warm-800 via-warm-900 to-warm-950">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-warm-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-warm-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-warm-400 text-sm tracking-widest uppercase mb-3">
              Curated with care
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold text-cream leading-tight mb-4">
              Exceptional Coffee,{" "}
              <span className="text-warm-300">Delivered Fresh</span>
            </h2>
            <p className="text-warm-300 text-base sm:text-lg leading-relaxed mb-8">
              From the world's finest growing regions to your morning ritual.
              Each bean is carefully sourced, roasted to perfection, and shipped
              within 48 hours of roasting.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="btn-primary bg-cream text-warm-900 hover:bg-warm-200 inline-flex items-center gap-2"
              >
                <Coffee className="w-4 h-4" />
                Explore Collection
              </a>
              <div className="flex items-center gap-2 text-warm-300">
                <Star className="w-4 h-4 fill-warm-400 text-warm-400" />
                <span className="text-sm">4.9 rating from 2,400+ customers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-warm-900">
              Our Collection
            </h3>
            <p className="text-warm-500 text-sm mt-1">
              {filteredProducts.length} coffee{filteredProducts.length !== 1 ? "s" : ""} available
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="space-y-4 mb-8">
          <div>
            <p className="text-xs font-medium text-warm-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" />
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-chip ${
                    selectedCategory === cat ? "active" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-warm-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              Roast Level
            </p>
            <div className="flex flex-wrap gap-2">
              {roastLevels.map((roast) => (
                <button
                  key={roast}
                  onClick={() => setSelectedRoast(roast)}
                  className={`filter-chip ${
                    selectedRoast === roast ? "active" : ""
                  }`}
                >
                  {roast}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onViewDetails={() => setSelectedProduct(product)}
                onAddToCart={() => addToCart(product)}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={() => toggleFavorite(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold text-warm-800 mb-2">
              No coffees found
            </h4>
            <p className="text-warm-500">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedRoast("All");
              }}
              className="btn-secondary mt-4"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-warm-900 text-warm-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-warm-700 rounded-full flex items-center justify-center">
                  <Coffee className="w-4 h-4 text-cream" />
                </div>
                <span className="font-bold text-cream">Ember & Bloom</span>
              </div>
              <p className="text-sm text-warm-400 leading-relaxed">
                Specialty coffee roasted with passion. Every cup tells a story of
                origin, craft, and care.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-cream mb-3">Quick Links</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-cream transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-cream transition-colors">Brewing Guides</a></li>
                <li><a href="#" className="hover:text-cream transition-colors">Subscriptions</a></li>
                <li><a href="#" className="hover:text-cream transition-colors">Wholesale</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-cream mb-3">Contact</h5>
              <ul className="space-y-2 text-sm">
                <li>hello@emberandbloom.co</li>
                <li>Mon–Fri: 8am – 6pm</li>
                <li>Free shipping over $40</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-warm-800 mt-8 pt-8 text-center text-xs text-warm-500">
            © 2026 Ember & Bloom Coffee Co. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={() => {
            addToCart(selectedProduct);
            setSelectedProduct(null);
          }}
          isFavorite={favorites.includes(selectedProduct.id)}
          onToggleFavorite={() => toggleFavorite(selectedProduct.id)}
        />
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <CartSidebar
          cart={cart}
          cartTotal={cartTotal}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {/* Checkout Modal */}
      {isCheckout && (
        <CheckoutModal
          cart={cart}
          cartTotal={cartTotal}
          step={checkoutStep}
          setStep={setCheckoutStep}
          orderComplete={orderComplete}
          onComplete={completeOrder}
          onClose={() => {
            setIsCheckout(false);
            setOrderComplete(false);
            setCheckoutStep(1);
          }}
        />
      )}
    </div>
  );
}

// Product Card Component
function ProductCard({
  product,
  index,
  onViewDetails,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}: {
  product: Product;
  index: number;
  onViewDetails: () => void;
  onAddToCart: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const roastColor =
    product.roast === "Light"
      ? "bg-amber-100 text-amber-800"
      : product.roast === "Medium"
      ? "bg-orange-100 text-orange-800"
      : "bg-warm-900 text-cream";

  return (
    <div
      className="card-hover bg-white rounded-2xl border border-warm-100 overflow-hidden animate-fadeIn"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Product Image Area */}
      <div className="relative h-48 bg-gradient-to-br from-warm-100 to-warm-200 flex items-center justify-center">
        <span className="text-6xl">{product.image}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-warm-400"
            }`}
          />
        </button>
        <div className="absolute top-3 left-3">
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-medium ${roastColor}`}
          >
            {product.roast} Roast
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-bold text-warm-900 text-lg leading-tight">
            {product.name}
          </h4>
          <span className="text-lg font-bold text-warm-800 whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-warm-500 flex items-center gap-1 mb-3">
          <MapPin className="w-3.5 h-3.5" />
          {product.origin}
        </p>

        {/* Flavor Notes */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.notes.slice(0, 3).map((note) => (
            <span
              key={note}
              className="px-2 py-0.5 bg-warm-100 text-warm-600 text-xs rounded-full"
            >
              {note}
            </span>
          ))}
          {product.notes.length > 3 && (
            <span className="px-2 py-0.5 text-warm-400 text-xs">
              +{product.notes.length - 3}
            </span>
          )}
        </div>

        {/* Intensity */}
        <div className="flex items-center gap-1.5 mb-4">
          <span className="text-xs text-warm-500 mr-1">Intensity</span>
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={`intensity-dot ${
                level <= product.intensity ? "filled" : ""
              }`}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onViewDetails}
            className="btn-secondary flex-1 text-sm py-2"
          >
            Details
          </button>
          <button onClick={onAddToCart} className="btn-primary flex-1 text-sm py-2">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Product Detail Modal
function ProductModal({
  product,
  onClose,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}: {
  product: Product;
  onClose: () => void;
  onAddToCart: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-56 sm:h-64 bg-gradient-to-br from-warm-200 to-warm-300 flex items-center justify-center rounded-t-3xl">
          <span className="text-8xl">{product.image}</span>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-warm-700" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <p className="text-sm text-warm-500 uppercase tracking-wider mb-1">
                {product.category} · {product.weight}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-warm-900">
                {product.name}
              </h3>
            </div>
            <button
              onClick={onToggleFavorite}
              className="p-2.5 border border-warm-200 rounded-full hover:bg-warm-50 transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? "fill-red-500 text-red-500" : "text-warm-400"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-warm-800">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-warm-500">per {product.weight}</span>
          </div>

          <p className="text-warm-600 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-warm-50 rounded-xl p-4">
              <p className="text-xs text-warm-500 uppercase tracking-wider mb-1">
                Origin
              </p>
              <p className="font-semibold text-warm-800 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-warm-500" />
                {product.origin}
              </p>
            </div>
            <div className="bg-warm-50 rounded-xl p-4">
              <p className="text-xs text-warm-500 uppercase tracking-wider mb-1">
                Roast Level
              </p>
              <p className="font-semibold text-warm-800 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-warm-500" />
                {product.roast}
              </p>
            </div>
          </div>

          {/* Flavor Notes */}
          <div className="mb-6">
            <p className="text-xs text-warm-500 uppercase tracking-wider mb-2">
              Tasting Notes
            </p>
            <div className="flex flex-wrap gap-2">
              {product.notes.map((note) => (
                <span
                  key={note}
                  className="px-3 py-1.5 bg-warm-100 text-warm-700 rounded-full text-sm font-medium"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Intensity */}
          <div className="mb-8">
            <p className="text-xs text-warm-500 uppercase tracking-wider mb-2">
              Intensity
            </p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className={`intensity-dot ${
                    level <= product.intensity ? "filled" : ""
                  }`}
                />
              ))}
              <span className="text-sm text-warm-600 ml-2">
                {product.intensity}/5
              </span>
            </div>
          </div>

          {/* Add to Cart */}
          <button onClick={onAddToCart} className="btn-primary w-full text-center py-3.5 text-base">
            Add to Cart — ${product.price.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}

// Cart Sidebar
function CartSidebar({
  cart,
  cartTotal,
  onClose,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: {
  cart: CartItem[];
  cartTotal: number;
  onClose: () => void;
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 modal-overlay" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slideIn flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-warm-100">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-warm-800" />
            <h3 className="text-lg font-bold text-warm-900">Your Cart</h3>
            <span className="text-sm text-warm-500">
              ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-warm-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-warm-600" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🛒</div>
              <p className="text-warm-600 font-medium mb-1">Your cart is empty</p>
              <p className="text-sm text-warm-400">
                Add some delicious coffee to get started
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 bg-warm-50 rounded-xl"
                >
                  <div className="w-14 h-14 bg-warm-200 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                    {item.product.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-warm-900 text-sm truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-warm-500">{item.product.weight}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.product.id, -1)
                          }
                          className="w-7 h-7 flex items-center justify-center bg-white border border-warm-200 rounded-md hover:bg-warm-100 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.product.id, 1)
                          }
                          className="w-7 h-7 flex items-center justify-center bg-white border border-warm-200 rounded-md hover:bg-warm-100 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-warm-800 text-sm">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => onRemove(item.product.id)}
                          className="p-1.5 text-warm-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-warm-100 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-warm-600">Subtotal</span>
              <span className="text-xl font-bold text-warm-900">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            {cartTotal >= 40 && (
              <p className="text-xs text-accent flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                Free shipping included!
              </p>
            )}
            {cartTotal < 40 && (
              <p className="text-xs text-warm-500">
                Add ${(40 - cartTotal).toFixed(2)} more for free shipping
              </p>
            )}
            <button
              onClick={onCheckout}
              className="btn-primary w-full text-center py-3.5"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Checkout Modal
function CheckoutModal({
  cart,
  cartTotal,
  step,
  setStep,
  orderComplete,
  onComplete,
  onClose,
}: {
  cart: CartItem[];
  cartTotal: number;
  step: number;
  setStep: (step: number) => void;
  orderComplete: boolean;
  onComplete: () => void;
  onClose: () => void;
}) {
  const shipping = cartTotal >= 40 ? 0 : 5.99;
  const total = cartTotal + shipping;

  if (orderComplete) {
    return (
      <div className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center animate-slideUp shadow-2xl">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-accent" />
          </div>
          <h3 className="text-2xl font-bold text-warm-900 mb-2">
            Order Confirmed!
          </h3>
          <p className="text-warm-500 mb-2">
            Thank you for your order. Your coffee is being prepared with care.
          </p>
          <p className="text-sm text-warm-400">
            Order #EB-{Math.random().toString(36).substr(2, 8).toUpperCase()}
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-warm-500">
            <Coffee className="w-4 h-4" />
            <span>Estimated delivery: 3–5 business days</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 modal-overlay flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-slideUp shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-warm-100">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="p-1.5 hover:bg-warm-100 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-warm-600" />
              </button>
            )}
            <h3 className="text-lg font-bold text-warm-900">Checkout</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-warm-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-warm-600" />
          </button>
        </div>

        {/* Progress */}
        <div className="px-5 pt-5">
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    s <= step
                      ? "bg-warm-800 text-cream"
                      : "bg-warm-100 text-warm-400"
                  }`}
                >
                  {s < step ? <Check className="w-4 h-4" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-0.5 rounded ${
                      s < step ? "bg-warm-800" : "bg-warm-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-warm-500 mb-6 -mt-4">
            <span>Details</span>
            <span>Shipping</span>
            <span>Confirm</span>
          </div>
        </div>

        {/* Step Content */}
        <div className="px-5 pb-5">
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="font-semibold text-warm-800 mb-4">
                Contact Information
              </h4>
              <div>
                <label className="text-sm text-warm-600 mb-1 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2.5 border border-warm-200 rounded-xl text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-100"
                />
              </div>
              <div>
                <label className="text-sm text-warm-600 mb-1 block">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 border border-warm-200 rounded-xl text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-100"
                />
              </div>
              <button
                onClick={() => setStep(2)}
                className="btn-primary w-full text-center py-3 mt-4"
              >
                Continue to Shipping
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="font-semibold text-warm-800 mb-4">
                Shipping Address
              </h4>
              <div>
                <label className="text-sm text-warm-600 mb-1 block">
                  Address
                </label>
                <input
                  type="text"
                  placeholder="123 Coffee Lane"
                  className="w-full px-4 py-2.5 border border-warm-200 rounded-xl text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-warm-600 mb-1 block">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Portland"
                    className="w-full px-4 py-2.5 border border-warm-200 rounded-xl text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-100"
                  />
                </div>
                <div>
                  <label className="text-sm text-warm-600 mb-1 block">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    placeholder="97201"
                    className="w-full px-4 py-2.5 border border-warm-200 rounded-xl text-sm focus:outline-none focus:border-warm-400 focus:ring-2 focus:ring-warm-100"
                  />
                </div>
              </div>
              <button
                onClick={() => setStep(3)}
                className="btn-primary w-full text-center py-3 mt-4"
              >
                Continue to Review
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="font-semibold text-warm-800 mb-4">
                Order Review
              </h4>

              {/* Order Items */}
              <div className="bg-warm-50 rounded-xl p-4 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.product.image}</span>
                      <div>
                        <p className="text-sm font-medium text-warm-800">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-warm-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-warm-800">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-sm">
                  <span className="text-warm-500">Subtotal</span>
                  <span className="text-warm-700">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-warm-500">Shipping</span>
                  <span className="text-warm-700">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-warm-200">
                  <span className="text-warm-900">Total</span>
                  <span className="text-warm-900">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment (simulated) */}
              <div className="bg-warm-50 rounded-xl p-4">
                <p className="text-sm font-medium text-warm-800 mb-2">
                  Payment Method
                </p>
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-warm-200">
                  <div className="w-10 h-7 bg-warm-800 rounded flex items-center justify-center">
                    <span className="text-cream text-[8px] font-bold">VISA</span>
                  </div>
                  <span className="text-sm text-warm-700">
                    •••• •••• •••• 4242
                  </span>
                </div>
              </div>

              <button
                onClick={onComplete}
                className="btn-primary w-full text-center py-3.5 mt-4"
              >
                Place Order — ${total.toFixed(2)}
              </button>
              <p className="text-xs text-center text-warm-400">
                This is a simulated checkout. No real payment will be processed.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
