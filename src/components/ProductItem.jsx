import { useCart } from '../hooks/useCart'; 
const toRupees = (usdPrice) => {
  return (usdPrice * 80).toFixed(0);  
};

const ProductItem = ({ product }) => {
  const { addToCart } = useCart();
   
  const productInRupees = {
    ...product,
    price: toRupees(product.price)
  };

  return (
    <div className="flex flex-col overflow-hidden transition-all duration-300 transform border rounded-lg shadow-lg border-gray-200/50 dark:border-gray-700/50 bg-light-card-bg dark:bg-dark-card-bg hover:shadow-2xl hover:-translate-y-1">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="object-cover w-full h-48"
      />
      <div className="flex flex-col flex-grow p-4">
        <h3 className="text-lg font-semibold truncate text-light-text dark:text-dark-text">{product.title}</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{product.description}</p>
        <div className="flex-grow" />
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-brand-thick-green dark:text-brand-light-green">
            ₹{productInRupees.price}
          </span>
          <button
            onClick={() => addToCart(productInRupees)}
            className="add-to-cart-btn px-4 py-2 font-semibold transition-colors duration-300 rounded-full"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;