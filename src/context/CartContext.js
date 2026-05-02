'use client';
import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

const initialState = {
  items: [],
  isDrawerOpen: false,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, size, quantity = 1 } = action.payload;
      const cartId = `${item.id}-${size.label}`;
      const existing = state.items.find((i) => i.cartId === cartId);
      
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.cartId === cartId
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        };
      }
      
      return {
        ...state,
        items: [
          ...state.items,
          {
            cartId,
            id: item.id,
            name: item.name,
            category: item.category,
            size: size.label,
            price: size.price,
            image: size.image || item.image,
            quantity,
          },
        ],
      };
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.cartId !== action.payload),
      };

    case 'UPDATE_QUANTITY': {
      const { cartId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.cartId !== cartId),
        };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.cartId === cartId ? { ...i, quantity } : i
        ),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'TOGGLE_DRAWER':
      return { ...state, isDrawerOpen: !state.isDrawerOpen };

    case 'SET_DRAWER':
      return { ...state, isDrawerOpen: action.payload };

    case 'LOAD_CART':
      return { ...state, items: action.payload };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cheesy-layers-cart');
      if (saved) {
        dispatch({ type: 'LOAD_CART', payload: JSON.parse(saved) });
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('cheesy-layers-cart', JSON.stringify(state.items));
    } catch (e) {
      // ignore
    }
  }, [state.items]);

  const addItem = (item, size, quantity) =>
    dispatch({ type: 'ADD_ITEM', payload: { item, size, quantity } });

  const removeItem = (cartId) =>
    dispatch({ type: 'REMOVE_ITEM', payload: cartId });

  const updateQuantity = (cartId, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { cartId, quantity } });

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const toggleDrawer = () => dispatch({ type: 'TOGGLE_DRAWER' });

  const setDrawer = (open) =>
    dispatch({ type: 'SET_DRAWER', payload: open });

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  const subtotal = state.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        isDrawerOpen: state.isDrawerOpen,
        itemCount,
        subtotal,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleDrawer,
        setDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
