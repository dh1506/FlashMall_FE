import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { formatVND } from "@/utils/FormatVND";

// Define order status enum
const OrderStatus = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
];

// Define interfaces
interface Address {
  country?: string;
  state?: string;
  city?: string;
  street?: string;
  zipcode?: string;
}

interface User {
  name: string;
  email: string;
  phoneNumber: string;
  role: string;
  address?: Address;
}

interface Product {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

interface OrderItem {
  id: string | number;
  quantity: number;
  price: number;
  status: string;
  createdAt: string;
  user: User;
  product: Product;
}

/**
 * Component AdminOrderDetailsPage hiển thị chi tiết đơn hàng và cho phép cập nhật trạng thái.
 *
 * @returns JSX.Element Trang chi tiết đơn hàng.
 */
const AdminOrderDetailsPage: React.FC = () => {
  const { itemId } = useParams<{ itemId: string }>();
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [message, setMessage] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<
    Record<string | number, string>
  >({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  /**
   * Lấy chi tiết đơn hàng từ API.
   *
   * @param itemId - ID của đơn hàng.
   */
  const fetchOrderDetails = async (itemId: string) => {
    try {
      setIsLoading(true);
      const response = await ApiService.getOrderItemById(itemId);
      const orderList = response.orderItemsList || [];
      setOrderItems(orderList);
      const initialStatus = orderList.reduce((acc: any, item: any) => {
        acc[item.id] = item.status;
        return acc;
      }, {} as Record<string | number, string>);
      setSelectedStatus(initialStatus);
    } catch (error: any) {
      setMessage({
        text:
          error.response?.data?.message ||
          error.message ||
          "Không thể lấy chi tiết đơn hàng",
        isError: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Cập nhật trạng thái đơn hàng.
   *
   * @param orderItemId - ID của mục đơn hàng.
   * @param newStatus - Trạng thái mới.
   */
  const handleStatusChange = (
    orderItemId: string | number,
    newStatus: string
  ) => {
    setSelectedStatus((prev) => ({ ...prev, [orderItemId]: newStatus }));
  };

  /**
   * Gửi yêu cầu cập nhật trạng thái đơn hàng.
   *
   * @param orderItemId - ID của mục đơn hàng.
   */
  const handleSubmitStatusChange = async (orderItemId: string | number) => {
    try {
      setIsLoading(true);
      await ApiService.updateOrderitemStatus(
        orderItemId,
        selectedStatus[orderItemId]
      );
      setMessage({
        text: "Cập nhật trạng thái đơn hàng thành công",
        isError: false,
      });
      setTimeout(() => setMessage(null), 3000);
      if (itemId) fetchOrderDetails(itemId); // Refresh order details
    } catch (error: any) {
      setMessage({
        text:
          error.response?.data?.message ||
          error.message ||
          "Không thể cập nhật trạng thái đơn hàng",
        isError: true,
      });
      setTimeout(() => setMessage(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Thử lại khi gặp lỗi.
   */
  const handleRetry = () => {
    setMessage(null);
    if (itemId) fetchOrderDetails(itemId);
  };

  /**
   * Lấy chi tiết đơn hàng khi component được mount.
   */
  useEffect(() => {
    if (itemId) {
      fetchOrderDetails(itemId);
    } else {
      setMessage({ text: "Không tìm thấy ID đơn hàng", isError: true });
      setTimeout(() => setMessage(null), 3000);
      setIsLoading(false);
    }
  }, [itemId]);

  if (isLoading) {
    return (
      <div className="w-full md:w-1/2 mx-auto p-5 mb-10 md:mb-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[200px] w-full" />
          ))}
          <Skeleton className="h-[100px] w-full md:col-span-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full md:w-1/2 mx-auto p-5 mb-10 md:mb-[100px]">
      <Button
        onClick={() => navigate("/admin/orders")}
        className="mb-4 py-2.5 px-3 text-white border border-gray-300 rounded-md text-[15px] hover:bg-gray-300 hover:text-black transition-colors duration-300"
        aria-label="Quay lại danh sách đơn hàng"
      >
        Quay lại
      </Button>
      {message && (
        <div className="text-center mb-4">
          <p className={message.isError ? "text-red-500" : "text-green-500"}>
            {message.text}
          </p>
          {message.isError && (
            <Button
              onClick={handleRetry}
              className="mt-2.5 py-2.5 px-3 text-white border-none rounded-md text-[15px] font-extrabold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
              aria-label="Thử lại"
            >
              Thử lại
            </Button>
          )}
        </div>
      )}
      <h2 className="text-center text-2xl font-bold mb-4">Chi tiết đơn hàng</h2>
      {orderItems.length === 0 ? (
        <p className="text-center text-gray-600">Không có chi tiết đơn hàng</p>
      ) : (
        orderItems.map((orderItem) => (
          <div
            key={orderItem.id}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4"
          >
            <Card
              className="border border-gray-200 p-4 h-fit"
              aria-label="Thông tin đơn hàng"
            >
              <CardHeader>
                <h3 className="text-xl font-bold text-brand-orange">
                  Thông tin đơn hàng
                </h3>
              </CardHeader>
              <CardContent>
                <p className="my-1.5">
                  <strong>Mã mục đơn hàng:</strong> {orderItem.id}
                </p>
                <p className="my-1.5">
                  <strong>Số lượng:</strong> {orderItem.quantity}
                </p>
                <p className="my-1.5">
                  <strong>Tổng giá:</strong>
                  {formatVND(Number(orderItem.price))} <span> VND</span>
                </p>
                <p className="my-1.5">
                  <strong>Trạng thái:</strong> {orderItem.status}
                </p>
                <p className="my-1.5">
                  <strong>Ngày đặt:</strong>{" "}
                  {new Date(orderItem.createdAt).toLocaleDateString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </p>
              </CardContent>
            </Card>
            <Card
              className="border border-gray-200 p-4 h-fit"
              aria-label="Thông tin người dùng"
            >
              <CardHeader>
                <h3 className="text-xl font-bold text-brand-orange">
                  Thông tin người dùng
                </h3>
              </CardHeader>
              <CardContent>
                <p className="my-1.5">
                  <strong>Tên:</strong> {orderItem.user.name}
                </p>
                <p className="my-1.5">
                  <strong>Email:</strong> {orderItem.user.email}
                </p>
                <p className="my-1.5">
                  <strong>Số điện thoại:</strong> {orderItem.user.phoneNumber}
                </p>
                <p className="my-1.5">
                  <strong>Vai trò:</strong> {orderItem.user.role}
                </p>
              </CardContent>
            </Card>
            <Card
              className="border border-gray-200 p-4 h-fit"
              aria-label="Địa chỉ giao hàng"
            >
              <CardHeader>
                <h3 className="text-xl font-bold text-brand-orange">
                  Địa chỉ giao hàng
                </h3>
              </CardHeader>
              <CardContent>
                <p className="my-1.5">
                  <strong>Quốc gia:</strong>{" "}
                  {orderItem.user.address?.country || "Không có thông tin"}
                </p>
                <p className="my-1.5">
                  <strong>Tỉnh/Thành phố:</strong>{" "}
                  {orderItem.user.address?.state || "Không có thông tin"}
                </p>
                <p className="my-1.5">
                  <strong>Thành phố:</strong>{" "}
                  {orderItem.user.address?.city || "Không có thông tin"}
                </p>
                <p className="my-1.5">
                  <strong>Đường:</strong>{" "}
                  {orderItem.user.address?.street || "Không có thông tin"}
                </p>
                <p className="my-1.5">
                  <strong>Mã bưu điện:</strong>{" "}
                  {orderItem.user.address?.zipcode || "Không có thông tin"}
                </p>
              </CardContent>
            </Card>
            <Card
              className="border border-gray-200 p-4 h-fit"
              aria-label="Thông tin sản phẩm"
            >
              <CardHeader>
                <h3 className="text-xl font-bold text-brand-orange">
                  Thông tin sản phẩm
                </h3>
              </CardHeader>
              <CardContent>
                <img
                  src={orderItem.product.imageUrl}
                  alt={orderItem.product.name}
                  className="max-w-[100px] my-2.5 object-cover"
                />
                <p className="my-1.5">
                  <strong>Tên:</strong> {orderItem.product.name}
                </p>
                <p className="my-1.5">
                  <strong>Mô tả:</strong> {orderItem.product.description}
                </p>
                <p className="my-1.5">
                  <strong>Giá:</strong> 
                  {formatVND(Number(orderItem.product.price))} <span> VND</span>
                </p>
              </CardContent>
            </Card>
            <Card
              className="border border-gray-200 p-4 md:col-span-2"
              aria-label="Thay đổi trạng thái đơn hàng"
            >
              <CardHeader>
                <h4 className="text-lg font-bold text-brand-orange">
                  Thay đổi trạng thái
                </h4>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <Select
                  value={selectedStatus[orderItem.id] || orderItem.status}
                  onValueChange={(value) =>
                    handleStatusChange(orderItem.id, value)
                  }
                >
                  <SelectTrigger className="py-2.5 px-3 w-[200px] mr-2.5">
                    <SelectValue placeholder="Chọn trạng thái" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[120px] overflow-y-auto">
                    {OrderStatus.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  onClick={() => handleSubmitStatusChange(orderItem.id)}
                  className="py-2.5 px-3 text-white border-none rounded-md text-[15px] bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                  aria-label={`Cập nhật trạng thái cho mục đơn hàng ${orderItem.id}`}
                  disabled={isLoading}
                >
                  {isLoading ? "Đang xử lý..." : "Cập nhật trạng thái"}
                </Button>
              </CardContent>
            </Card>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminOrderDetailsPage;
