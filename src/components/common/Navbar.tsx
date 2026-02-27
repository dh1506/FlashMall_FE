import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ApiService from "@/service/ApiService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { ShoppingBagIcon, ShoppingCart } from "lucide-react";

const Navbar: React.FC = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const navigate = useNavigate();
  const isAdmin = ApiService.isAdmin();
  const isAuthenticated = ApiService.isAuthenticated();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleSearchSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/?search=${searchValue}`);
    }
  };

  const handleLogout = () => {
    ApiService.logout();
    navigate("/login");
  };

  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    `no-underline text-gray-700 mx-2.5 font-bold ${
      isActive ? "underline" : "hover:text-black"
    }`;

  return (
    <nav className="flex flex-wrap items-center justify-between bg-gray-300 shadow-2xl py-3 px-6 text-xl font-semibold">
      <div className="flex items-center gap-4">
        <NavLink to="/" aria-label="Trang chủ">
          <ShoppingBagIcon className="text-gray-700 h-6 w-6" />
        </NavLink>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <NavLink to="/" className={getLinkClass}>
          Trang chủ
        </NavLink>
        <NavLink to="/categories" className={getLinkClass}>
          Danh mục
        </NavLink>
        {isAuthenticated && (
          <NavLink to="/profile" className={getLinkClass}>
            Tài khoản của tôi
          </NavLink>
        )}
        {isAdmin && (
          <NavLink to="/admin" className={getLinkClass}>
            Quản trị
          </NavLink>
        )}
        {!isAuthenticated && (
          <NavLink to="/login" className={getLinkClass}>
            Đăng nhập
          </NavLink>
        )}
        {isAuthenticated && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                className="no-underline text-gray-700 mx-2.5 hover:bg-gray-700 hover:text-white transition-colors duration-300"
                aria-label="Đăng xuất"
              >
                Đăng xuất
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Xác nhận đăng xuất</AlertDialogTitle>
                <AlertDialogDescription>
                  Bạn có chắc chắn muốn đăng xuất?
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Hủy</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleLogout}
                  className="bg-gray-700 text-white hover:bg-gray-300 hover:text-white transition-colors duration-300"
                >
                  Đăng xuất
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      <div className="flex items-center gap-4 w-full shadow-2xs sm:w-auto mt-2 sm:mt-0">
        <form
          className="flex w-full sm:w-64 space-x-2"
          onSubmit={handleSearchSubmit}
        >
          <Input
            type="text"
            placeholder="Tìm kiếm sản phẩm"
            value={searchValue}
            onChange={handleSearchChange}
            className="w-full bg-white"
            aria-label="Tìm kiếm sản phẩm"
          />
          <Button
            type="submit"
            className="bg-gray-700 text-white font-bold hover:bg-gray-300 hover:text-black transition-colors duration-300"
            aria-label="Tìm kiếm"
          >
            Tìm kiếm
          </Button>
        </form>
        <NavLink
          to="/cart"
          className="text-gray-700 mx-2.5 font-bold hover:text-black"
          aria-label="Giỏ hàng"
        >
          <ShoppingCart className="h-6 w-6" />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
