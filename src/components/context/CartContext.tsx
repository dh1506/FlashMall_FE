import React, { createContext, useReducer, useContext, useEffect } from "react";

// Định nghĩa cấu trúc của một mục trong giỏ hàng
interface CartItem {
  id: string | number; // Điều chỉnh dựa trên kiểu ID thực tế
  name?: string; // Thêm các thuộc tính khác nếu cần
  price?: number;
  quantity: number;
}

// Định nghĩa cấu trúc trạng thái giỏ hàng
interface CartState {
  cart: CartItem[];
}

// Định nghĩa cấu trúc các hành động
type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { id: string | number } }
  | { type: "INCREMENT_ITEM"; payload: { id: string | number } }
  | { type: "DECREMENT_ITEM"; payload: { id: string | number } }
  | { type: "CLEAR_CART" };

// Định nghĩa kiểu giá trị của context
interface CartContextType {
  cart: CartItem[];
  dispatch: React.Dispatch<CartAction>;
}

// Tạo CartContext với giá trị mặc định là undefined
const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * Trạng thái ban đầu của giỏ hàng, được tải từ localStorage hoặc khởi tạo là mảng rỗng.
 */
const initialState: CartState = {
  cart: (() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  })(),
};

/**
 * Hàm reducer để quản lý trạng thái giỏ hàng dựa trên các hành động được gửi.
 *
 * @param state - Trạng thái hiện tại của giỏ hàng.
 * @param action - Hành động thực hiện trên giỏ hàng (ví dụ: thêm, xóa, tăng, giảm, xóa toàn bộ).
 * @returns Trạng thái giỏ hàng đã được cập nhật.
 */
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      // Kiểm tra xem mục đã tồn tại trong giỏ hàng chưa
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );
      let newCart: CartItem[];

      if (existingItem) {
        // Nếu mục đã tồn tại, tăng số lượng lên 1
        newCart = state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Nếu mục chưa tồn tại, thêm mới với số lượng 1
        newCart = [...state.cart, { ...action.payload, quantity: 1 }];
      }
      // Cập nhật localStorage
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { ...state, cart: newCart };
    }

    case "REMOVE_ITEM": {
      // Xóa mục khỏi giỏ hàng theo ID
      const newCart = state.cart.filter(
        (item) => item.id !== action.payload.id
      );
      // Cập nhật localStorage
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { ...state, cart: newCart };
    }

    case "INCREMENT_ITEM": {
      // Tăng số lượng của một mục theo ID
      const newCart = state.cart.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      // Cập nhật localStorage
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { ...state, cart: newCart };
    }

    case "DECREMENT_ITEM": {
      // Giảm số lượng của một mục theo ID, nhưng không dưới 1
      const newCart = state.cart.map((item) =>
        item.id === action.payload.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      // Cập nhật localStorage
      localStorage.setItem("cart", JSON.stringify(newCart));
      return { ...state, cart: newCart };
    }

    case "CLEAR_CART": {
      // Xóa toàn bộ giỏ hàng và xóa khỏi localStorage
      localStorage.removeItem("cart");
      return { ...state, cart: [] };
    }

    default:
      return state;
  }
};

/**
 * Thành phần cung cấp context giỏ hàng để bao bọc ứng dụng và cung cấp context cho các thành phần con.
 *
 * @param props - Thuộc tính của thành phần.
 * @param props.children - Các thành phần con sẽ có quyền truy cập vào context giỏ hàng.
 * @returns JSX.Element bao bọc các thành phần con với CartContext.Provider.
 */
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Đồng bộ trạng thái giỏ hàng với localStorage khi thay đổi
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

/**
 * Hook tùy chỉnh để truy cập context giỏ hàng.
 *
 * @returns Giá trị context giỏ hàng (cart và dispatch).
 * @throws Error nếu hook được sử dụng ngoài CartProvider.
 */
export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart phải được sử dụng trong một CartProvider");
  }
  return context;
};
