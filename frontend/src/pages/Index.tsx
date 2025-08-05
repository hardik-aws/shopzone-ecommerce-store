
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import ProductGrid from '@/components/ProductGrid';
import Cart from '@/components/Cart';
import ProductDetail from '@/components/ProductDetail';
import CartPage from '@/pages/CartPage';
import AccountPage from '@/pages/AccountPage';
import { Product } from '@/types/product';
import { CartItem } from '@/types/cart';

const Index = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const HomeContent = () => (
    <>
      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      ) : (
        <ProductGrid
          searchQuery={searchQuery}
          onProductClick={setSelectedProduct}
          onAddToCart={addToCart}
        />
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomeContent />} />
          <Route 
            path="/cart" 
            element={
              <CartPage 
                items={cartItems}
                onUpdateQuantity={updateCartQuantity}
              />
            } 
          />
          <Route path="/account" element={<AccountPage />} />
        </Routes>
      </main>

      <Cart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateCartQuantity}
      />
    </div>
  );
};

export default Index;
