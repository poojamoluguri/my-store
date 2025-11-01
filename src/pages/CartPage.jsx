import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';

const CartPage = () => {
  const { cart, totalPrice, cartCount } = useCart();

  if (cartCount === 0) {
    return (
      <div className="container p-4 mx-auto text-center">
        <h1 className="my-8 text-3xl font-bold">Your Cart is Empty</h1>
        <Link 
          to="/"
          className="px-6 py-3 font-semibold text-blue transition-colors duration-200 rounded-full bg-brand-olive dark:bg-brand-mustard hover:bg-brand-thick-green"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container p-4 mx-auto">
      <h1 className="my-8 text-3xl font-bold text-center">Your Shopping Cart</h1>
      <div className="flex flex-col gap-10 lg:flex-row">
 
        <div className="lg:w-2/3">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
 
        <div className="lg:w-1/3">
          <div className="p-6 border rounded-lg shadow-lg bg-light-card-bg dark:bg-dark-card-bg border-gray-200/50 dark:border-gray-700/50">
            <h2 className="mb-4 text-2xl font-semibold">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span className="text-gray-45 dark:text-gray-45">Subtotal ({cartCount} items)</span>
              <span className="font-semibold">₹{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-45 dark:text-gray-45">Shipping</span>
              <span className="font-semibold text-brand-thick-green">FREE</span>
            </div>
            <hr className="my-4" />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full px-6 py-3 mt-6 font-semibold text-blue transition-colors duration-300 rounded-full bg-brand-thick-green hover:bg-brand-olive">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;