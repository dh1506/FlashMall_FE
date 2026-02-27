import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/components/context/CartContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { formatVND } from "@/utils/FormatVND";

// Định nghĩa kiểu cho sản phẩm
interface Product {
  id: string | number;
  name: string;
  price: string | number;
  description?: string;
  imageUrl?: string;
}

// Định nghĩa kiểu cho context giỏ hàng
interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  dispatch: React.Dispatch<{
    type: string;
    payload: Product | { id: string | number };
  }>;
}

/**
 * Props cho component ProductList.
 */
interface ProductListProps {
  products: Product[];
}

/**
 * Component ProductList hiển thị danh sách sản phẩm với khả năng thêm vào giỏ hàng và điều chỉnh số lượng.
 *
 * @param props - Các thuộc tính của component.
 * @param props.products - Danh sách sản phẩm để hiển thị.
 * @returns JSX.Element Danh sách sản phẩm.
 */
const ProductList: React.FC<ProductListProps> = ({ products }) => {
  const { cart, dispatch } = useCart() as CartContextType;

  /**
   * Thêm sản phẩm vào giỏ hàng.
   *
   * @param product - Sản phẩm cần thêm.
   */
  const addToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM", payload: product });
  };

  /**
   * Tăng số lượng sản phẩm trong giỏ hàng.
   *
   * @param product - Sản phẩm cần tăng số lượng.
   */
  const incrementItem = (product: Product) => {
    dispatch({ type: "INCREMENT_ITEM", payload: product });
  };

  /**
   * Giảm số lượng sản phẩm trong giỏ hàng hoặc xóa nếu số lượng là 1.
   *
   * @param product - Sản phẩm cần giảm số lượng.
   */
  const decrementItem = (product: Product) => {
    const cartItem = cart.find((item) => item.id === product.id);
    if (cartItem && cartItem.quantity > 1) {
      dispatch({ type: "DECREMENT_ITEM", payload: product });
    } else {
      dispatch({ type: "REMOVE_ITEM", payload: product });
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5 mx-4 md:mx-20">
      {products.map((product) => {
        const cartItem = cart.find((item) => item.id === product.id);
        return (
          <Card
            key={product.id}
            className="w-[300px] border border-gray-200 shadow-sm overflow-hidden transition-transform duration-300 ease hover:shadow-lg hover:-translate-y-1"
          >
            <CardHeader className="p-0">
              <Link
                to={`/product/${product.id}`}
                className="text-inherit no-underline"
              >
                <img
                  src={product.imageUrl || "/fallback-image.png"}
                  alt={product.name}
                  className="w-full h-[200px] object-cover"
                />
              </Link>
            </CardHeader>
            <CardContent className="text-center p-2.5">
              <Link
                to={`/product/${product.id}`}
                className="text-inherit no-underline"
              >
                <h3 className="text-gray-800 text-lg my-2.5">{product.name}</h3>
                <p className="text-gray-500 text-sm my-2.5 mx-5 h-[60px] overflow-hidden">
                  {product.description || "Không có mô tả"}
                </p>
                <span className="text-gray-800 text-base my-2.5 block font-bold">
                  {formatVND(product.price)} <span>VND</span>
                </span>
              </Link>
            </CardContent>
            <CardFooter className="flex items-center justify-center p-2.5">
              {cartItem ? (
                <div className="flex items-center gap-2.5">
                  <Button
                    onClick={() => decrementItem(product)}
                    className="py-[3px] px-[15px] text-white border-none rounded text-lg bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                    aria-label={`Giảm số lượng của ${product.name}`}
                  >
                    -
                  </Button>
                  <span className="text-lg text-gray-800">
                    {cartItem.quantity}
                  </span>
                  <Button
                    onClick={() => incrementItem(product)}
                    className="py-[3px] px-[15px] text-white border-none rounded text-lg bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                    aria-label={`Tăng số lượng của ${product.name}`}
                  >
                    +
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => addToCart(product)}
                  className="my-2.5 py-2.5 px-5 text-white border-none rounded text-base bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                  aria-label={`Thêm ${product.name} vào giỏ hàng`}
                >
                  Thêm vào giỏ hàng
                </Button>
              )}
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
};

export default ProductList;
