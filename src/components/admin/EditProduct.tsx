import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

// Define category interface
interface Category {
  id: string | number;
  name: string;
}

// Define form validation schema with zod
const formSchema = z.object({
  image: z.instanceof(File).optional(),
  categoryId: z.string().min(1, "Vui lòng chọn danh mục"),
  name: z.string().min(1, "Vui lòng nhập tên sản phẩm"),
  description: z.string().min(1, "Vui lòng nhập mô tả"),
  price: z
    .string()
    .min(1, "Vui lòng nhập giá")
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) > 0,
      "Giá phải là số dương"
    ),
});

/**
 * Component EditProductPage cung cấp giao diện để chỉnh sửa sản phẩm hiện có.
 *
 * @returns JSX.Element Trang chỉnh sửa sản phẩm.
 */
const EditProductPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [message, setMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const navigate = useNavigate();

  // Initialize form with react-hook-form and zod
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      image: undefined,
      categoryId: "",
      name: "",
      description: "",
      price: "",
    },
  });

  /**
   * Lấy danh sách danh mục và thông tin sản phẩm từ API khi component được mount.
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [categoryRes, productRes] = await Promise.all([
          ApiService.getAllCategory(),
          productId
            ? ApiService.getProductById(productId)
            : Promise.resolve(null),
        ]);
        setCategories(categoryRes.categorysList || []);
        if (productRes) {
          form.reset({
            name: productRes.product.name,
            description: productRes.product.description,
            price: String(productRes.product.price),
            categoryId: String(productRes.product.categoryId),
          });
          setImagePreview(productRes.product.imageUrl);
        }
      } catch (error: any) {
        setMessage({
          text:
            error.response?.data?.message ||
            error.message ||
            "Không thể lấy thông tin sản phẩm hoặc danh mục",
          isError: true,
        });
        setTimeout(() => setMessage(null), 3000);
      } finally {
        setIsLoading(false);
      }
    };

    if (productId) {
      fetchData();
    } else {
      setMessage({ text: "Không tìm thấy ID sản phẩm", isError: true });
      setTimeout(() => setMessage(null), 3000);
      setIsLoading(false);
    }
  }, [productId, form]);

  /**
   * Xử lý khi chọn hình ảnh và tạo bản xem trước.
   *
   * @param e - Sự kiện chọn file.
   * @param onChange - Hàm cập nhật giá trị trường form.
   */
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (file: File | undefined) => void
  ) => {
    const file = e.target.files?.[0];
    onChange(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  /**
   * Xử lý gửi biểu mẫu để cập nhật sản phẩm.
   *
   * @param data - Dữ liệu biểu mẫu sản phẩm.
   */
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    if (!productId) {
      setMessage({ text: "Không tìm thấy ID sản phẩm", isError: true });
      setTimeout(() => setMessage(null), 3000);
      return;
    }
    try {
      setIsLoading(true);
      const formData = new FormData();
      if (data.image) formData.append("image", data.image);
      formData.append("productId", productId);
      formData.append("categoryId", data.categoryId);
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", data.price);

      const response = await ApiService.updateProduct(formData);
      setMessage({ text: response.message, isError: false });
      setTimeout(() => {
        setMessage(null);
        navigate("/admin/products");
      }, 3000);
    } catch (error: any) {
      setMessage({
        text:
          error.response?.data?.message ||
          error.message ||
          "Không thể cập nhật sản phẩm",
        isError: true,
      });
      setTimeout(() => setMessage(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="w-1/2 mx-auto mb-[250px] p-5">
        <Skeleton className="h-8 w-1/2 mb-2.5" />
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full mb-2.5" />
        ))}
        <Skeleton className="h-10 w-1/4" />
      </div>
    );
  }

  return (
    <div className="w-1/2 mx-auto mb-[250px] p-5">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col"
        >
          <h2 className="text-2xl font-bold mb-2.5">Chỉnh sửa sản phẩm</h2>
          {message && (
            <p
              className={`text-center mb-5 ${
                message.isError ? "text-red-500" : "text-green-500"
              }`}
            >
              {message.text}
            </p>
          )}
          <FormField
            control={form.control}
            name="image"
            render={({ field }) => (
              <FormItem className="mb-2.5">
                <FormLabel className="font-bold text-brand-orange">
                  Hình ảnh
                </FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, field.onChange)}
                    className="py-2.5 px-3 text-base"
                  />
                </FormControl>
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Xem trước hình ảnh sản phẩm"
                    className="max-w-[100px] my-2.5"
                  />
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem className="mb-2.5">
                <FormLabel className="font-bold text-brand-orange">
                  Danh mục
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="py-2.5 px-3 text-base">
                      <SelectValue placeholder="Chọn danh mục" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={String(cat.id)}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="mb-2.5">
                <FormLabel className="font-bold text-brand-orange">
                  Tên sản phẩm
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Nhập tên sản phẩm"
                    {...field}
                    className="py-2.5 px-3 text-base"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="mb-2.5">
                <FormLabel className="font-bold text-brand-orange">
                  Mô tả
                </FormLabel>
                <FormControl>
                  <textarea
                    placeholder="Nhập mô tả"
                    {...field}
                    className="py-2.5 px-3 text-base w-full border border-gray-300 rounded-md resize-y"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem className="mb-2.5">
                <FormLabel className="font-bold text-brand-orange">
                  Giá
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Nhập giá"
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
            className="py-3.5 px-5 text-white border-none rounded text-base bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 disabled:opacity-50"
            aria-label="Cập nhật sản phẩm"
          >
            {isLoading ? "Đang xử lý..." : "Cập nhật"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default EditProductPage;
