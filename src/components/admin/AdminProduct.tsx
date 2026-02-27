import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import Pagination from "../common/Pagination";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";

// Define product interface
interface Product {
  id: string | number;
  name: string;
}

/**
 * Component AdminProductPage hiển thị danh sách sản phẩm và cung cấp chức năng thêm, chỉnh sửa, xóa sản phẩm.
 *
 * @returns JSX.Element Trang quản lý sản phẩm.
 */
const AdminProductPage: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const itemsPerPage = 10;

  /**
   * Lấy danh sách sản phẩm từ API.
   */
  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await ApiService.getAllProducts();
      const productList = response.productsList || [];
      setAllProducts(productList);
      setTotalPages(Math.ceil(productList.length / itemsPerPage));
      setProducts(
        productList.slice(
          (currentPage - 1) * itemsPerPage,
          currentPage * itemsPerPage
        )
      );
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể lấy danh sách sản phẩm"
      );
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Điều hướng đến trang chỉnh sửa sản phẩm.
   *
   * @param id - ID của sản phẩm.
   */
  const handleEdit = (id: string | number) => {
    navigate(`/admin/edit-product/${id}`);
  };

  /**
   * Xóa sản phẩm và làm mới danh sách.
   *
   * @param id - ID của sản phẩm.
   */
  const handleDelete = async (id: string | number) => {
    try {
      await ApiService.deleteProduct(id);
      fetchProducts();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể xóa sản phẩm"
      );
      setTimeout(() => setError(null), 3000);
    }
  };

  /**
   * Cập nhật sản phẩm hiển thị khi thay đổi trang.
   */
  useEffect(() => {
    setProducts(
      allProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      )
    );
  }, [currentPage, allProducts]);

  /**
   * Lấy danh sách sản phẩm khi component được mount.
   */
  useEffect(() => {
    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="w-1/2 mx-auto p-5">
        <Skeleton className="h-8 w-1/3 mb-5" />
        <Skeleton className="h-10 w-1/4 mb-5" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full mb-0.5" />
        ))}
        <Skeleton className="h-10 w-1/2 mx-auto mt-5" />
      </div>
    );
  }

  return (
    <div className="w-1/2 mx-auto p-5 items-center">
      <Card className="rounded-md">
        <CardHeader>
          <h2 className="text-2xl font-bold mb-5">Sản phẩm</h2>
        </CardHeader>
        <CardContent>
          {error && <p className="text-red-500 text-center mb-5">{error}</p>}
          <Button
            onClick={() => navigate("/admin/add-product")}
            className="my-1.5 py-2.5 px-3 text-white border-none rounded-md text-lg font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
            aria-label="Thêm sản phẩm"
          >
            Thêm sản phẩm
          </Button>
          {products.length === 0 ? (
            <p className="text-center text-gray-600">Không có sản phẩm nào</p>
          ) : (
            <ul className="list-none p-0">
              {products.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between py-2.5 px-2.5 pl-3.5 mb-0.5 border border-gray-200 rounded-md"
                >
                  <span className="flex-1 text-gray-700">{product.name}</span>
                  <div className="flex gap-2.5">
                    <Button
                      onClick={() => handleEdit(product.id)}
                      className="py-2.5 px-3 text-white border-none rounded-md text-lg font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                      aria-label={`Chỉnh sửa sản phẩm ${product.name}`}
                    >
                      Chỉnh sửa
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          className="py-2.5 px-3 text-white border-none rounded-md text-lg font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                          aria-label={`Xóa sản phẩm ${product.name}`}
                        >
                          Xóa
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                          <AlertDialogDescription>
                            Bạn có chắc chắn muốn xóa sản phẩm "{product.name}"?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Hủy</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(product.id)}
                            className="bg-gray-700 text-white hover:bg-gray-300 hover:text-black transition-colors duration-300"
                          >
                            Xóa
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminProductPage;
