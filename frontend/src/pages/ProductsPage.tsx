import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductGrid from '@/components/ProductGrid';
import { Product } from '@/types/product';
import { CartItem } from '@/types/cart';

interface ProductsPageProps {
  searchQuery: string;
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

const ProductsPage = ({ searchQuery, cartItems, setCartItems }: ProductsPageProps) => {
  const { category } = useParams();
  
  useEffect(() => {
    document.title = category ? `ShopZone - ${category}` : 'ShopZone - Products';
  }, [category]);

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
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">{category || 'All Products'}</h1>
        <p className="text-muted-foreground">{category ? `Browse ${category} products` : 'Browse our complete product catalog'}</p>
      </div>
      <ProductGrid
        searchQuery={category || searchQuery}
        onAddToCart={addToCart}
      />
    </div>
  );
};

export default ProductsPage;