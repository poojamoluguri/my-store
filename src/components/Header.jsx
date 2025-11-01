import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import ThemeToggle from './ThemeToggle';
import { FaHome } from 'react-icons/fa';

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <nav className="container flex items-center justify-between p-4 mx-auto">
        <Link to="/" className="text-2xl font-bold italic flex items-center gap-2">
        <FaHome />
          <span>Pooja's Mini Shop</span>
        </Link>
        <div className="flex items-center gap-6">
          <ThemeToggle />
          <Link to="/cart" className="relative">
            <FiShoppingCart className="w-6 h-6" />
            <span className="absolute flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full -top-2 -right-3 bg-red-600">
              {cartCount}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;