import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import AccountPage from "./pages/AccountPage";
import WishlistPage from "./pages/WishlistPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFound from "./pages/NotFound";
import { useState, useEffect } from "react";
import { CartItem } from "@/types/cart";
import { api } from "@/services/api";

const queryClient = new QueryClient();

const App = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cart = await api.cart.get('user-1');
        setCartItems(cart);
      } catch (error) {
        console.error('Failed to fetch cart:', error);
      }
    };
    fetchCart();
  }, []);

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Header
              cartItemCount={getTotalItems()}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<HomePage searchQuery={searchQuery} cartItems={cartItems} setCartItems={setCartItems} />} />
                <Route path="/products" element={<ProductsPage searchQuery={searchQuery} cartItems={cartItems} setCartItems={setCartItems} />} />
                <Route path="/products/:name" element={<ProductDetailPage cartItems={cartItems} setCartItems={setCartItems} />} />
                <Route path="/category/:category" element={<ProductsPage searchQuery={searchQuery} cartItems={cartItems} setCartItems={setCartItems} />} />
                <Route path="/cart" element={<CartPage items={cartItems} setCartItems={setCartItems} />} />
                <Route path="/checkout" element={<CheckoutPage items={cartItems} onOrderComplete={handleOrderComplete} />} />
                <Route path="/order-success" element={<OrderSuccessPage />} />
                <Route path="/account" element={<AccountPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
