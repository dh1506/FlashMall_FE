import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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

// Define form data interface
interface FormData {
  email: string;
  name: string;
  phoneNumber: string;
  password: string;
}


// Define form validation schema with zod
const formSchema = z.object({
  email: z.string().email("Vui lòng nhập email hợp lệ"),
  name: z.string().min(1, "Vui lòng nhập tên"),
  phoneNumber: z.string().min(1, "Vui lòng nhập số điện thoại"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

/**
 * Component RegisterPage cung cấp giao diện đăng ký người dùng với biểu mẫu.
 *
 * @returns JSX.Element Trang đăng ký người dùng.
 */
const RegisterPage: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  // Initialize form with react-hook-form and zod
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      name: "",
      phoneNumber: "",
      password: "",
    },
  });

  /**
   * Xử lý gửi biểu mẫu đăng ký.
   *
   * @param data - Dữ liệu biểu mẫu.
   */
  const handleSubmit = async (data: FormData) => {
    try {
      const response = await ApiService.registerUser(data);
      if (response.status === 200) {
        setMessage("Đăng ký người dùng thành công");
        setTimeout(() => {
          navigate("/login");
        }, 4000);
      }
    } catch (error: any) {
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Không thể đăng ký người dùng"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto my-[50px] p-5 border border-gray-300 rounded-xl">
      <h2 className="text-center text-2xl font-bold mb-5">Đăng ký</h2>
      {message && (
        <p
          className={`text-center text-lg ${
            message.includes("thành công") ? "text-green-500" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="mb-3">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Nhập email"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="mb-3">
                <FormLabel>Tên</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập tên"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="mb-3">
                <FormLabel>Số điện thoại</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập số điện thoại"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="mb-3">
                <FormLabel>Mật khẩu</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Nhập mật khẩu"
                    {...field}
                    className="py-2 px-3 border border-gray-300 rounded-md"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            className="py-2.5 px-4 text-white border-none rounded-md text-lg bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
          >
            Đăng ký
          </Button>
          <p className="mt-5 text-sm text-center">
            Đã có tài khoản?{" "}
            <Link to="/login" className="text-black font-bold no-underline">
              Đăng nhập
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
};

export default RegisterPage;
