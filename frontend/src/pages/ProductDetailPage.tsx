import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductDetail from '@/components/ProductDetail';
import { Product } from '@/types/product';
import { CartItem } from '@/types/cart';
import { api } from '@/services/api';



interface ProductDetailPageProps {
  cartItems: CartItem[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

const ProductDetailPage = ({ cartItems, setCartItems }: ProductDetailPageProps) => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const products = await api.products.getAll();
        const foundProduct = products.find(p => p.title.toLowerCase().replace(/\s+/g, '-') === name);
        if (foundProduct) {
          const productWithRating = {
            ...foundProduct,
            rating: { rate: foundProduct.rating_rate, count: foundProduct.rating_count }
          };
          setProduct(productWithRating);
          document.title = `ShopZone - ${foundProduct.title}`;
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
        setProduct(null);
      }
    };
    
    fetchProduct();
  }, [name]);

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

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Button onClick={() => navigate(-1)} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Button>
      </div>
    );
  }

  return (
    <ProductDetail
      product={product}
      onBack={() => navigate(-1)}
      onAddToCart={addToCart}
    />
  );
};

export default ProductDetailPage;