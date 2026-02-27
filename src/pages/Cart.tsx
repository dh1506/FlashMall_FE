import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "@/service/ApiService";
import { useCart } from "@/components/context/CartContext";
import { Button } from "@/components/ui/button";
import { formatVND } from "@/utils/FormatVND";

// Define Product interface
interface Product {
  id: string | number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
}

// Define CartItem interface
interface CartItem extends Product {
  quantity: number;
}

// Define CartContext type
interface CartContextType {
  cart: CartItem[];
  dispatch: React.Dispatch<{
    type: string;
    payload?: Product | { id: string | number };
  }>;
}

// Define OrderItem interface for API request
interface OrderItem {
  productId: string | number;
  quantity: number;
}

/**
 * Component CartPage displays the shopping cart with items, quantity controls, and checkout functionality.
 *
 * @returns JSX.Element Cart page with items or empty state message.
 */
const CartPage: React.FC = () => {
  const { cart, dispatch } = useCart() as CartContextType;
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  /**
   * Increase the quantity of a product in the cart.
   *
   * @param product - Product to increment.
   */
  const incrementItem = (product: Product) => {
    dispatch({ type: "INCREMENT_ITEM", payload: product });
  };

  /**
   * Decrease the quantity of a product in the cart or remove it if quantity is 1.
   *
   * @param product - Product to decrement.
   */
  const decrementItem = (product: Product) => {
    const cartItem = cart.find((item) => item.id === product.id);
    if (cartItem && cartItem.quantity > 1) {
      dispatch({ type: "DECREMENT_ITEM", payload: product });
    } else {
      dispatch({ type: "REMOVE_ITEM", payload: product });
    }
  };

  /**
   * Calculate the total price of items in the cart.
   */
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  /**
   * Handle checkout process, creating an order if authenticated.
   */
  const handleCheckout = async () => {
    if (!ApiService.isAuthenticated()) {
      setMessage("Bạn cần đăng nhập trước khi đặt hàng");
      setTimeout(() => {
        setMessage(null);
        navigate("/login");
      }, 3000);
      return;
    }

    const orderItems: OrderItem[] = cart.map((item) => ({
      productId: item.id,
      quantity: item.quantity,
    }));

    const orderRequest = {
      totalPrice,
      items: orderItems,
    };

    try {
      const response = await ApiService.createOrder(orderRequest);
      setMessage(response.message);

      setTimeout(() => {
        setMessage(null);
      }, 5000);

      if (response.status === 200) {
        dispatch({ type: "CLEAR_CART" });
      }
    } catch (error: any) {
      setMessage(
        error.response?.data?.message || error.message || "Không thể đặt hàng"
      );
      setTimeout(() => {
        setMessage(null);
      }, 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mb-40 p-5 text-gray-700">
      <h1 className="text-3xl font-bold text-center mb-5">Giỏ hàng</h1>
      {message && (
        <p className="text-center text-brand-orange text-2xl font-bold">
          {message}
        </p>
      )}

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-xl">
          Giỏ hàng của bạn trống
        </p>
      ) : (
        <div>
          <ul className="list-none p-0">
            {cart.map((item) => (
              <li
                key={item.id}
                className="border border-gray-300 rounded-md mb-5 p-2.5 flex items-center"
              >
                <img
                  src={item.imageUrl || "/fallback-image.png"}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md mr-5"
                />
                <div>
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-gray-600">{item.description}</p>
                  <div className="flex items-center gap-2.5">
                    <Button
                      onClick={() => decrementItem(item)}
                      className="py-1 px-2.5 text-white border-none rounded-sm text-lg bg-gray-700 hover:bg-brand-orange-dark transition-colors duration-300"
                      aria-label={`Giảm số lượng của ${item.name}`}
                    >
                      -
                    </Button>
                    <span className="text-lg">{item.quantity}</span>
                    <Button
                      onClick={() => incrementItem(item)}
                      className="py-1 px-2.5 text-white border-none rounded-sm text-lg bg-gray-700 hover:bg-brand-orange-dark transition-colors duration-300"
                      aria-label={`Tăng số lượng của ${item.name}`}
                    >
                      +
                    </Button>
                  </div>
                  <span className="block text-lg">
                    {formatVND(item.price)}
                    <span> VND</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <h2 className="text-2xl font-bold text-center mt-5">
            Tổng cộng: {formatVND(totalPrice)}
            <span> VND</span>
          </h2>
          <Button
            onClick={handleCheckout}
            className="py-7 mt-5 mx-auto w-[99%] text-white text-lg border-none rounded-md bg-gray-700 hover:bg-gray-400 hover:text-black transition-colors duration-300"
            aria-label="Thanh toán giỏ hàng"
          >
            Thanh toán
          </Button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
