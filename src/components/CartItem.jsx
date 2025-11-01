import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';
import { useCart } from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex flex-col p-4 mb-4 border rounded-lg shadow-sm sm:flex-row gap-4 bg-light-card-bg dark:bg-dark-card-bg border-gray-200/50 dark:border-gray-700/50">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="object-cover w-full h-32 rounded-lg sm:w-32 sm:h-auto"
      />
      <div className="flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-lg font-bold text-brand-thick-green dark:text-brand-light-green">
            ₹{item.price}
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-2 rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-red-300 dark:hover:bg-gray-500"
            >
              <FaMinus className="w-3 h-3" color='black' />
            </button>
            <span className="w-8 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-2 rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-green-300 dark:hover:bg-gray-500"
            >
              <FaPlus className="w-3 h-3" color='black' />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500 hover:text-red-700"
          >
            <FaTrash className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;