import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "@/components/context/CartContext";
import ApiService from "@/service/ApiService";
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
    payload: Product | { id: string | number };
  }>;
}

/**
 * Component ProductDetailsPage displays detailed information about a single product and allows adding to or modifying the cart.
 *
 * @returns JSX.Element Product details page with cart controls.
 */
const ProductDetailsPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const { cart, dispatch } = useCart() as CartContextType;
  const [product, setProduct] = useState<Product | null>(null);

  /**
   * Fetch product details by ID from the API.
   */
  const fetchProduct = async () => {
    try {
      const response = await ApiService.getProductById(productId);
      setProduct(response.product);
    } catch (error: any) {
      console.error(error.message || "Không thể tải chi tiết sản phẩm");
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  /**
   * Add product to cart.
   */
  const addToCart = () => {
    if (product) {
      dispatch({ type: "ADD_ITEM", payload: product });
    }
  };

  /**
   * Increment product quantity in cart.
   */
  const incrementItem = () => {
    if (product) {
      dispatch({ type: "INCREMENT_ITEM", payload: product });
    }
  };

  /**
   * Decrement product quantity in cart or remove it if quantity is 1.
   */
  const decrementItem = () => {
    if (product) {
      const cartItem = cart.find((item) => item.id === product.id);
      if (cartItem && cartItem.quantity > 1) {
        dispatch({ type: "DECREMENT_ITEM", payload: product });
      } else {
        dispatch({ type: "REMOVE_ITEM", payload: product });
      }
    }
  };

  if (!product) {
    return (
      <p className="text-center text-gray-500 text-xl">
        Đang tải chi tiết sản phẩm...
      </p>
    );
  }

  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="flex flex-col items-center max-w-[350px] mx-auto my-40 p-4 border border-gray-300 rounded-xl gap-4">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-[350px] h-auto"
      />
      <h1 className="text-center text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-600">{product.description}</p>
      <span className="block text-xl text-brand-orange">
        {formatVND(product.price)}
        <span> VND</span>
      </span>
      {cartItem ? (
        <div className="flex items-center justify-center gap-2.5">
          <Button
            onClick={decrementItem}
            className="py-2.5 px-4 w-12 text-white border-none rounded-md text-base bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
            aria-label={`Giảm số lượng của ${product.name}`}
          >
            -
          </Button>
          <span className="text-lg text-gray-800">{cartItem.quantity}</span>
          <Button
            onClick={incrementItem}
            className="py-2.5 px-4 w-12 text-white border-none rounded-md text-base bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
            aria-label={`Tăng số lượng của ${product.name}`}
          >
            +
          </Button>
        </div>
      ) : (
        <Button
          onClick={addToCart}
          className="w-full py-2.5 px-4 text-white border-none rounded-md text-base bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
        >
          Thêm vào giỏ hàng
        </Button>
      )}
    </div>
  );
};

export default ProductDetailsPage;
