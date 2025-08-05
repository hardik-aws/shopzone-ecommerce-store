
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/types/product';

import { api } from '@/services/api';

interface ProductGridProps {
  searchQuery: string;
  onAddToCart: (product: Product) => void;
}

const ProductGrid = ({ searchQuery, onAddToCart }: ProductGridProps) => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await api.products.getAll(searchQuery);
        setFilteredProducts(products.map(p => ({
          ...p,
          rating: { rate: p.rating_rate, count: p.rating_count }
        })));
      } catch (error) {
        console.error('Failed to fetch products:', error);
        setFilteredProducts([]);
      }
    };
    
    fetchProducts();
  }, [searchQuery]);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">
          {searchQuery ? (searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)) : 'Featured Products'}
        </h2>
        <p className="text-muted-foreground">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={() => window.location.href = `/products/${product.title.toLowerCase().replace(/\s+/g, '-')}`}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            {searchQuery ? `No products found in "${searchQuery}" category.` : 'No products found.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
