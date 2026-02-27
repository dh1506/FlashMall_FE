import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductList from "@/components/common/ProductList";
import Pagination from "@/components/common/Pagination";
import ApiService from "@/service/ApiService";

// Định nghĩa kiểu cho sản phẩm
interface Product {
  id: string | number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  // Thêm các thuộc tính khác nếu cần
}

/**
 * Component Home hiển thị danh sách sản phẩm với phân trang và hỗ trợ tìm kiếm.
 *
 * @returns JSX.Element Trang chính của ứng dụng với danh sách sản phẩm hoặc thông báo lỗi.
 */
const Home: React.FC = () => {
  const location = useLocation();
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 8;

  /**
   * Lấy danh sách sản phẩm từ API dựa trên tham số tìm kiếm hoặc lấy toàn bộ sản phẩm.
   */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setError(null);
        let allProducts: Product[] = [];
        const queryParams = new URLSearchParams(location.search);
        const searchItem = queryParams.get("search");

        if (searchItem) {
          const response = await ApiService.searchProducts(searchItem);
          allProducts = response.productsList || [];
        } else {
          const response = await ApiService.getAllProducts();
          allProducts = response.productsList || [];
        }
        setTotalPages(Math.ceil(allProducts.length / itemsPerPage));
        setProducts(
          allProducts.slice(
            (currentPage - 1) * itemsPerPage,
            currentPage * itemsPerPage
          )
        );
      } catch (error: any) {
        setError(
          error.response?.data?.message ||
            error.message ||
            "Không thể tải danh sách sản phẩm"
        );
      }
    };

    fetchProducts();
  }, [location.search, currentPage]);

  return (
    <div className="p-5">
      {error ? (
        <p className="text-center text-red-500 text-xl mt-5">{error}</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-500 text-xl mt-5">
          Không tìm thấy sản phẩm
        </p>
      ) : (
        <>
          <ProductList products={products} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page: any) => setCurrentPage(page)}
          />
        </>
      )}
    </div>
  );
};

export default Home;
