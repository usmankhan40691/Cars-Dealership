import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { toast } from 'react-toastify';
import { cartService } from '../services/cart.service';
import { useAuth } from './AuthContext';
import type { ApiCar } from './DealershipContext';

export interface CartItem {
  id: number;
  car: ApiCar;
  quantity: number;
  subtotal: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  total_price: number;
  total_items: number;
}

interface CartContextValue {
  cart: Cart | null;
  isLoading: boolean;
  addToCart: (car_id: number, quantity?: number, car?: ApiCar) => Promise<void>;
  updateQuantity: (item_id: number, quantity: number) => Promise<void>;
  removeFromCart: (item_id: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);
const CART_STORAGE_KEY = 'elite_motors_cart';
let nextItemId = 1000;

function buildCart(items: CartItem[]): Cart {
  const total_price = items.reduce((sum, i) => sum + Number(i.subtotal), 0);
  const total_items = items.reduce((sum, i) => sum + i.quantity, 0);
  return { id: 1, items, total_price, total_items };
}

// Load cart from localStorage
function loadCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return [];
}

// Save cart to localStorage
function saveCartToStorage(items: CartItem[]) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch { /* ignore */ }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => loadCartFromStorage());
  const [isLoading, setIsLoading] = useState(false);
  const [useBackend, setUseBackend] = useState(true);

  // Persist to localStorage whenever items change
  useEffect(() => {
    saveCartToStorage(items);
  }, [items]);

  const cart = buildCart(items);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) return; // keep local cart
    try {
      const { data } = await cartService.getCart();
      if (data?.items && data.items.length > 0) {
        setItems(data.items);
        setUseBackend(true);
      }
    } catch {
      setUseBackend(false);
    }
  }, [isAuthenticated]);

  const addToCart = async (car_id: number, quantity = 1, car?: ApiCar) => {
    setIsLoading(true);
    try {
      if (isAuthenticated && useBackend) {
        try {
          const { data } = await cartService.addToCart(car_id, quantity);
          if (data?.items) {
            setItems(data.items);
            toast.success('Added to cart!');
            return;
          }
        } catch (err: any) {
          if (err.response?.status !== 404 && err.response?.status !== 400) throw err;
          setUseBackend(false);
        }
      }

      if (!car) { toast.error('Could not add to cart.'); return; }

      setItems((prev) => {
        const existing = prev.find((i) => i.car.id === car_id);
        if (existing) {
          return prev.map((i) =>
            i.car.id === car_id
              ? { ...i, quantity: i.quantity + quantity, subtotal: Number(i.car.price) * (i.quantity + quantity) }
              : i,
          );
        }
        return [...prev, { id: nextItemId++, car, quantity, subtotal: Number(car.price) * quantity }];
      });
      toast.success('Added to cart!');
    } catch {
      toast.error('Failed to add to cart.');
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (item_id: number, quantity: number) => {
    if (isAuthenticated && useBackend) {
      try {
        const { data } = await cartService.updateCartItem(item_id, quantity);
        if (data?.items) { setItems(data.items); return; }
      } catch { setUseBackend(false); }
    }
    setItems((prev) =>
      prev.map((i) => i.id === item_id ? { ...i, quantity, subtotal: Number(i.car.price) * quantity } : i),
    );
  };

  const removeFromCart = async (item_id: number) => {
    if (isAuthenticated && useBackend) {
      try {
        const { data } = await cartService.removeFromCart(item_id);
        if (data?.items) { setItems(data.items); toast.info('Removed from cart.'); return; }
      } catch { setUseBackend(false); }
    }
    setItems((prev) => prev.filter((i) => i.id !== item_id));
    toast.info('Removed from cart.');
  };

  const clearCart = async () => {
    if (isAuthenticated && useBackend) {
      try { await cartService.clearCart(); } catch { setUseBackend(false); }
    }
    setItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  return (
    <CartContext.Provider value={{ cart, isLoading, addToCart, updateQuantity, removeFromCart, clearCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
