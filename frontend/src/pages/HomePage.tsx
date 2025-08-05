import { useEffect } from 'react';
import ProductGrid from '@/components/ProductGrid';
import { Product } from '@/types/product';
import { CartItem } from '@/types/cart';

interface HomePageProps {
  searchQuery: string;
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

const HomePage = ({ searchQuery, cartItems, setCartItems }: HomePageProps) => {
  useEffect(() => {
    document.title = 'ShopZone - Home';
  }, []);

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

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to ShopZone</h1>
        <p className="text-xl text-muted-foreground">Discover amazing products at great prices</p>
      </div>
      <ProductGrid
        searchQuery={searchQuery}
        onAddToCart={addToCart}
      />
    </div>
  );
};

export default HomePage;