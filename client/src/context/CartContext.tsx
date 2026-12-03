import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Product, CartItem, CartContextType } from "../types";

// ✅ Notification type
export interface Notification {
  id: string;
  type: "item_removed";
  product: {
    id: number;
    title: string;
    image: string;
    price: number;
    quantity: number;
  };
  timestamp: string;
  read: boolean;
}

export interface HistoryEntry {
  id: string;
  action: "added_to_cart" | "removed_from_cart" | "checkout" | "viewed_product";
  product?: {
    id: number;
    title: string;
    image: string;
    price: number;
    quantity?: number;
  };
  timestamp: string;
  total?: number;
}

interface ExtendedCartContextType extends CartContextType {
  history: HistoryEntry[];
  clearHistory: () => void;
  notifications: Notification[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  dismissNotification: (id: string) => void;
}

const CartContext = createContext<ExtendedCartContextType | undefined>(undefined);

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage("shophub_cart", [])
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    loadFromStorage("shophub_history", [])
  );
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    loadFromStorage("shophub_notifications", [])
  );

  useEffect(() => { localStorage.setItem("shophub_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("shophub_history", JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem("shophub_notifications", JSON.stringify(notifications)); }, [notifications]);

  const addToHistory = (
    action: HistoryEntry["action"],
    product?: HistoryEntry["product"],
    total?: number
  ) => {
    const entry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      action,
      product,
      total,
      timestamp: new Date().toISOString(),
    };
    setHistory((prev) => [entry, ...prev]);
  };

  // ✅ Add a notification (only for removals)
  const addNotification = (product: Notification["product"]) => {
    const entry: Notification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: "item_removed",
      product,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [entry, ...prev]);
  };

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id);
    const newQuantity = existing ? existing.quantity + 1 : 1;

    const newCart = existing
      ? cart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQuantity } : item
        )
      : [...cart, { ...product, quantity: 1 }];

    setCart(newCart);

    addToHistory("added_to_cart", {
      id: product.id,
      title: product.title,
      image: product.image,
      price: product.price,
      quantity: newQuantity,
    });
  };

  const removeFromCart = (productId: number) => {
    const item = cart.find((p) => p.id === productId);

    setCart(cart.filter((p) => p.id !== productId));

    if (item) {
      addToHistory("removed_from_cart", {
        id: item.id,
        title: item.title,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      });
      // ✅ Trigger notification for removal
      addNotification({
        id: item.id,
        title: item.title,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      });
    }
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    if (cart.length > 0) {
      addToHistory(
        "checkout",
        undefined,
        cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      );
    }
    setCart([]);
    localStorage.removeItem("shophub_cart");
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("shophub_history");
  };

  // ✅ Notification actions
  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
    localStorage.removeItem("shophub_notifications");
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        history,
        clearHistory,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        clearNotifications,
        dismissNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}