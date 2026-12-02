import { createContext, useContext, useMemo, useState } from "react";

type CartLine = {
  productId: string;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);

    return {
      lines,
      count,
      add(productId, qty = 1) {
        setLines((current) => {
          const existing = current.find((line) => line.productId === productId);
          if (!existing) {
            return [...current, { productId, qty }];
          }
          return current.map((line) =>
            line.productId === productId ? { ...line, qty: line.qty + qty } : line,
          );
        });
      },
      setQty(productId, qty) {
        setLines((current) => {
          if (qty <= 0) {
            return current.filter((line) => line.productId !== productId);
          }
          return current.map((line) =>
            line.productId === productId ? { ...line, qty } : line,
          );
        });
      },
      clear() {
        setLines([]);
      },
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error("useCart must be used within CartProvider");
  }
  return value;
}
