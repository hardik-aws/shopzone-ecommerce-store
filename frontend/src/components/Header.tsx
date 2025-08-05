
import { Search, ShoppingCart, Menu, User, Heart, Package } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  cartItemCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header = ({ cartItemCount, searchQuery, onSearchChange }: HeaderProps) => {
  const location = useLocation();
  
  return (
    <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="bg-primary-foreground text-primary rounded-lg p-2">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="currentColor">
                <path d="M8 12h16l-1.5 8H9.5L8 12z"/>
                <circle cx="11" cy="25" r="2"/>
                <circle cx="21" cy="25" r="2"/>
                <path d="M6 8h3l1 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold hidden sm:block">ShopZone</h1>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-3xl mx-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-12 pr-4 h-12 bg-background/95 text-foreground border-0 rounded-lg shadow-sm focus:shadow-md transition-shadow"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Link to="/account">
              <Button variant="ghost" className="flex items-center gap-2 text-primary-foreground hover:bg-primary-foreground/10">
                <User className="h-5 w-5" />
                <span className="hidden md:inline">Account</span>
              </Button>
            </Link>


            
            <Link to="/cart">
              <Button
                variant="ghost"
                className="flex items-center gap-2 relative text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden md:inline">Cart</span>
                {cartItemCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            <Link to="/wishlist">
              <Button variant="ghost" className="flex items-center gap-2 text-primary-foreground hover:bg-primary-foreground/10">
                <Heart className="h-5 w-5" />
                <span className="hidden md:inline">Wishlist</span>
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="md:hidden text-primary-foreground hover:bg-primary-foreground/10">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Categories - Modern horizontal scroll */}
        <nav className="mt-6 overflow-x-auto">
          <div className="flex gap-6 pb-2 min-w-max">
            {['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books', 'Health & Beauty', 'Toys', 'Automotive'].map((category) => (
              <Link
                key={category}
                to={`/category/${category}`}
                className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground whitespace-nowrap py-2 px-4 rounded-full hover:bg-primary-foreground/10 transition-all"
              >
                {category}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
