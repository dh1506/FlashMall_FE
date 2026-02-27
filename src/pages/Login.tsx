import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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
  password: string;
}


// Define form validation schema with zod
const formSchema = z.object({
  email: z.string().email("Vui lòng nhập email hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

/**
 * Component LoginPage cung cấp giao diện đăng nhập người dùng với biểu mẫu.
 *
 * @returns JSX.Element Trang đăng nhập người dùng.
 */
const LoginPage: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  // Initialize form with react-hook-form and zod
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  /**
   * Xử lý gửi biểu mẫu đăng nhập.
   *
   * @param data - Dữ liệu biểu mẫu.
   */
  const handleSubmit = async (data: FormData) => {
    try {
      const response = await ApiService.loginUser(data);
      if (response.status === 200) {
        setMessage("Đăng nhập thành công");
        localStorage.setItem("token", response.token);
        localStorage.setItem("role", response.role);
        setTimeout(() => {
          navigate("/profile");
        }, 4000);
      }
    } catch (error: any) {
      setMessage(
        error.response?.data?.message || error.message || "Không thể đăng nhập"
      );
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="max-w-md mx-auto my-[50px] p-5 border border-gray-300 rounded-xl">
      <h2 className="text-center text-2xl font-bold mb-5">Đăng nhập</h2>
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
            Đăng nhập
          </Button>
          <p className="mt-5 text-sm text-center">
            Chưa có tài khoản?{" "}
            <Link to="/register" className="font-bold no-underline">
              Đăng ký
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
};

export default LoginPage;
