import { createContext, useReducer, useEffect } from 'react';
import { toast } from 'react-hot-toast';
 
const ACTION_TYPES = {
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  SET_CART: 'SET_CART',
};

 
const cartReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.ADD_TO_CART: {
      const itemInCart = state.find((item) => item.id === action.payload.id);
      toast.success(`${action.payload.title} added to cart!`);
      if (itemInCart) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    
    case ACTION_TYPES.REMOVE_FROM_CART: {
      toast.error(`Item removed from cart!`);
      return state.filter((item) => item.id !== action.payload.id);
    }
    
    case ACTION_TYPES.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      if (quantity === 0) {
        
        return state.filter((item) => item.id !== id);
      }
      return state.map((item) =>
        item.id === id ? { ...item, quantity } : item
      );
    }
    
    case ACTION_TYPES.SET_CART: {
      return action.payload;
    }
    
    default:
      return state;
  }
};

 
const getInitialState = () => {
  const localCart = localStorage.getItem('cart');
  return localCart ? JSON.parse(localCart) : [];
};

 
export const CartContext = createContext();
 
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, getInitialState());
 
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
 
  const addToCart = (product) => {
    dispatch({ type: ACTION_TYPES.ADD_TO_CART, payload: product });
  };

  const removeFromCart = (id) => {
    dispatch({ type: ACTION_TYPES.REMOVE_FROM_CART, payload: { id } });
  };

  const updateQuantity = (id, quantity) => {
    dispatch({ type: ACTION_TYPES.UPDATE_QUANTITY, payload: { id, quantity } });
  };
 
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};