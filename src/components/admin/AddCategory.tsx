import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ApiService from "../../service/ApiService";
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

// Define form validation schema with zod
const formSchema = z.object({
  name: z.string().min(1, "Vui lòng nhập tên danh mục"),
});

/**
 * Component AddCategory cung cấp giao diện để thêm danh mục mới.
 *
 * @returns JSX.Element Trang thêm danh mục.
 */
const AddCategory: React.FC = () => {
  const [message, setMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  // Initialize form with react-hook-form and zod
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  /**
   * Xử lý gửi biểu mẫu để tạo danh mục mới.
   *
   * @param data - Dữ liệu biểu mẫu danh mục.
   */
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      setIsLoading(true);
      const response = await ApiService.createCategory({ name: data.name });
      setMessage({ text: response.message, isError: false });
      setTimeout(() => {
        setMessage(null);
        navigate("/admin/categories");
      }, 3000);
    } catch (error: any) {
      setMessage({
        text:
          error.response?.data?.message ||
          error.message ||
          "Không thể lưu danh mục",
        isError: true,
      });
      setTimeout(() => setMessage(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto my-[50px] p-5 border border-gray-300 rounded-md">
      {message && (
        <p
          className={`text-center mb-5 ${
            message.isError ? "text-red-500" : "text-green-500"
          }`}
        >
          {message.text}
        </p>
      )}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col"
        >
          <h2 className="text-2xl font-bold mb-2.5">Thêm danh mục</h2>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="mb-2.5">
                <FormLabel className="font-bold text-brand-orange">
                  Tên danh mục
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập tên danh mục"
                    {...field}
                    className="py-2.5 px-3 text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="py-3 px-5 text-white border-none rounded text-base font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 disabled:opacity-50"
            aria-label="Thêm danh mục"
          >
            {isLoading ? "Đang xử lý..." : "Thêm"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default AddCategory;
