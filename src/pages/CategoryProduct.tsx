import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiService from "@/service/ApiService";
import ProductList from "@/components/common/ProductList";
import Pagination from "@/components/common/Pagination";

// Define Product interface
interface Product {
  id: string | number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
}

/**
 * Component CategoryProductsPage displays a list of products for a specific category with pagination.
 *
 * @returns JSX.Element List of products for the category or an error message.
 */
const CategoryProductsPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const itemsPerPage = 8;

  /**
   * Fetch products for the specified category from the API.
   */
  const fetchProducts = async () => {
    try {
      setError(null);
      const response = await ApiService.getAllProductsByCategoryId(categoryId);
      const allProducts = response.productsList || [];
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
          "Không thể tải danh sách sản phẩm theo danh mục"
      );
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [categoryId, currentPage]);

  return (
    <div className="p-5">
      {error ? (
        <p className="text-center text-red-500 text-xl mt-5">{error}</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-500 text-xl mt-5">
          Không tìm thấy sản phẩm trong danh mục
        </p>
      ) : (
        <>
          <ProductList products={products} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}
    </div>
  );
};

export default CategoryProductsPage;
