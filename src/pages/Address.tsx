import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ApiService from "@/service/ApiService";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

// Define address interface
interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Define form validation schema with zod
const formSchema = z.object({
  street: z.string().min(1, "Vui lòng nhập tên đường"),
  city: z.string().min(1, "Vui lòng nhập thành phố"),
  state: z.string().min(1, "Vui lòng nhập tỉnh/thành"),
  zipCode: z.string().min(1, "Vui lòng nhập mã bưu điện"),
  country: z.string().min(1, "Vui lòng nhập quốc gia"),
});

/**
 * Component AddressPage cung cấp giao diện để thêm hoặc chỉnh sửa địa chỉ người dùng.
 *
 * @returns JSX.Element Trang thêm/chỉnh sửa địa chỉ.
 */
const AddressPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Initialize form with react-hook-form and zod
  const form = useForm<Address>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    },
  });

  /**
   * Lấy thông tin địa chỉ người dùng từ API khi ở trang chỉnh sửa.
   */
  useEffect(() => {
    if (location.pathname === "/edit-address") {
      fetchUserInfo();
    }
  }, [location.pathname]);

  /**
   * Gọi API để lấy thông tin địa chỉ người dùng.
   */
  const fetchUserInfo = async () => {
    try {
      setIsLoading(true);
      const response = await ApiService.getLoggedInUserInfo();
      if (response.user.address) {
        form.reset(response.user.address);
      }
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể lấy thông tin người dùng"
      );
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Xử lý gửi biểu mẫu để lưu hoặc cập nhật địa chỉ.
   *
   * @param data - Dữ liệu biểu mẫu địa chỉ.
   */
  const handleSubmit = async (data: Address) => {
    try {
      setIsLoading(true);
      await ApiService.saveAddress(data);
      navigate("/profile");
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể lưu/cập nhật địa chỉ"
      );
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && location.pathname === "/edit-address") {
    return (
      <div className="max-w-xl mx-auto p-5">
        <Skeleton className="h-8 w-1/2 mx-auto mb-5" />
        <Skeleton className="h-10 w-full mb-5" />
        <Skeleton className="h-10 w-full mb-5" />
        <Skeleton className="h-10 w-full mb-5" />
        <Skeleton className="h-10 w-full mb-5" />
        <Skeleton className="h-10 w-full mb-5" />
        <Skeleton className="h-10 w-1/4 mx-auto" />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-5 bg-gray-50 rounded-lg shadow-md">
      <h2 className="text-center text-2xl font-bold mb-5">
        {location.pathname === "/edit-address"
          ? "Chỉnh sửa địa chỉ"
          : "Thêm địa chỉ"}
      </h2>
      {error && <p className="text-center text-red-500 mb-5">{error}</p>}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col"
        >
          <FormField
            control={form.control}
            name="street"
            render={({ field }) => (
              <FormItem className="mb-5">
                <FormLabel className="font-bold text-brand-orange">
                  Đường
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập tên đường"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem className="mb-5">
                <FormLabel className="font-bold text-brand-orange">
                  Thành phố
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập thành phố"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem className="mb-5">
                <FormLabel className="font-bold text-brand-orange">
                  Tỉnh/Thành
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập tỉnh/thành"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="zipCode"
            render={({ field }) => (
              <FormItem className="mb-5">
                <FormLabel className="font-bold text-brand-orange">
                  Mã bưu điện
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập mã bưu điện"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem className="mb-5">
                <FormLabel className="font-bold text-brand-orange">
                  Quốc gia
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập quốc gia"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="py-2.5 px-5 text-white border-none rounded text-base font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 disabled:opacity-50"
            aria-label={
              location.pathname === "/edit-address"
                ? "Cập nhật địa chỉ"
                : "Lưu địa chỉ"
            }
          >
            {isLoading
              ? "Đang xử lý..."
              : location.pathname === "/edit-address"
              ? "Cập nhật địa chỉ"
              : "Lưu địa chỉ"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default AddressPage;
