import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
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

// Define category interface
interface Category {
  id: string | number;
  name: string;
}

/**
 * Component AdminCategoryPage hiển thị danh sách danh mục và cung cấp chức năng thêm, chỉnh sửa, xóa danh mục.
 *
 * @returns JSX.Element Trang quản lý danh mục.
 */
const AdminCategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  /**
   * Lấy danh sách danh mục từ API khi component được mount.
   */
  useEffect(() => {
    fetchCategories();
  }, []);

  /**
   * Gọi API để lấy danh sách danh mục.
   */
  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      const response = await ApiService.getAllCategory();
      setCategories(response.categorysList || []);
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể lấy danh sách danh mục"
      );
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Điều hướng đến trang chỉnh sửa danh mục.
   *
   * @param id - ID của danh mục.
   */
  const handleEdit = (id: string | number) => {
    navigate(`/admin/edit-category/${id}`);
  };

  /**
   * Xóa danh mục và làm mới danh sách.
   *
   * @param id - ID của danh mục.
   */
  const handleDelete = async (id: string | number) => {
    try {
      await ApiService.deleteCategory(id);
      fetchCategories();
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể xóa danh mục"
      );
      setTimeout(() => setError(null), 3000);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto mb-[50px] p-5">
        <Skeleton className="h-8 w-1/3 mb-5" />
        <Skeleton className="h-10 w-1/4 mb-5" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full mb-0.5" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mb-[50px] mt-10">
      <Card className="p-5 rounded-md">
        <CardHeader>
          <h2 className="text-2xl font-bold mb-5">Danh mục</h2>
        </CardHeader>
        <CardContent>
          {error && <p className="text-center text-red-500 mb-5">{error}</p>}
          <Button
            onClick={() => navigate("/admin/add-category")}
            className="mb-2.5 py-2.5 px-3.5 text-white border-none rounded text-xl font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
            aria-label="Thêm danh mục"
          >
            Thêm danh mục
          </Button>
          {categories.length === 0 ? (
            <p className="text-center text-gray-600">Không có danh mục nào</p>
          ) : (
            <ul className="list-none p-0">
              {categories.map((category) => (
                <li
                  key={category.id}
                  className="flex items-center justify-between py-2.5 px-2.5 pl-3.5 mb-0.5 border border-gray-300 rounded-md"
                >
                  <span className="text-gray-700">{category.name}</span>
                  <div className="flex gap-2.5">
                    <Button
                      onClick={() => handleEdit(category.id)}
                      className="py-2 px-4 text-white border-none rounded text-base font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                      aria-label={`Chỉnh sửa danh mục ${category.name}`}
                    >
                      Chỉnh sửa
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          className="py-2 px-4 text-white border-none rounded text-base font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                          aria-label={`Xóa danh mục ${category.name}`}
                        >
                          Xóa
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                          <AlertDialogDescription>
                            Bạn có chắc chắn muốn xóa danh mục "{category.name}
                            "?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Hủy</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(category.id)}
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
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminCategoryPage;
