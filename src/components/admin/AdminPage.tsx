import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

/**
 * Component AdminPage cung cấp giao diện quản trị với các nút điều hướng đến các trang quản lý.
 *
 * @returns JSX.Element Trang quản trị.
 */
const AdminPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center mb-[200px] mt-10">
      <h1 className="text-4xl font-bold mb-5">Chào mừng Quản trị viên</h1>
      <Button
        onClick={() => navigate("/admin/categories")}
        className="my-2.5 py-5 px-5 text-white border-none rounded-lg text-xl font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 w-full max-w-xs"
        aria-label="Quản lý danh mục"
      >
        Quản lý danh mục
      </Button>
      <Button
        onClick={() => navigate("/admin/products")}
        className="my-2.5 py-5 px-5 text-white border-none rounded-lg text-xl font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 w-full max-w-xs"
        aria-label="Quản lý sản phẩm"
      >
        Quản lý sản phẩm
      </Button>
      <Button
        onClick={() => navigate("/admin/orders")}
        className="my-2.5 py-5 px-5 text-white border-none rounded-lg text-xl font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 w-full max-w-xs"
        aria-label="Quản lý đơn hàng"
      >
        Quản lý đơn hàng
      </Button>
    </div>
  );
};

export default AdminPage;
