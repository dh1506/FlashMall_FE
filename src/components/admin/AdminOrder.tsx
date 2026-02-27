import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "@/service/ApiService";
import Pagination from "@/components/common/Pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

// Define order interface
interface Order {
  id: string | number;
  user: { name: string };
  status: string;
  price: number;
  createdAt: string;
}

// Define order status enum
const OrderStatus = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
];

/**
 * Component AdminOrdersPage hiển thị danh sách đơn hàng và cung cấp chức năng lọc và xem chi tiết.
 *
 * @returns JSX.Element Trang quản lý đơn hàng.
 */
const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  /**
   * Lấy danh sách đơn hàng từ API.
   */
  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const response = await ApiService.getAllOrders();
      const orderList = response.orderItemsList || [];
      setOrders(orderList);
      const filtered = statusFilter
        ? orderList.filter((order : any) => order.status === statusFilter)
        : orderList;
      setTotalPages(Math.ceil(filtered.length / itemsPerPage));
      setFilteredOrders(
        filtered.slice(
          (currentPage - 1) * itemsPerPage,
          currentPage * itemsPerPage
        )
      );
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể lấy danh sách đơn hàng"
      );
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Cập nhật danh sách đơn hàng lọc và phân trang khi thay đổi bộ lọc hoặc trang.
   */
  useEffect(() => {
    const filtered = statusFilter
      ? orders.filter((order) => order.status === statusFilter)
      : orders;
    setTotalPages(Math.ceil(filtered.length / itemsPerPage));
    setFilteredOrders(
      filtered.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      )
    );
  }, [statusFilter, currentPage, orders]);

  /**
   * Lấy danh sách đơn hàng khi component được mount.
   */
  useEffect(() => {
    fetchOrders();
  }, []);

  /**
   * Xử lý thay đổi bộ lọc trạng thái.
   *
   * @param value - Giá trị trạng thái được chọn.
   */
  const handleFilterChange = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  /**
   * Điều hướng đến trang chi tiết đơn hàng.
   *
   * @param id - ID của đơn hàng.
   */
  const handleOrderDetails = (id: string | number) => {
    navigate(`/admin/order-details/${id}`);
  };

  /**
   * Thử lại khi gặp lỗi.
   */
  const handleRetry = () => {
    setError(null);
    fetchOrders();
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-5">
        <Skeleton className="h-8 w-1/4 mb-5" />
        <Skeleton className="h-10 w-1/2 mb-5" />
        <Skeleton className="h-[300px] w-full mb-5" />
        <Skeleton className="h-10 w-1/2 mx-auto" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-5">
      <h2 className="text-3xl font-bold mb-5">Đơn hàng</h2>
      {error && (
        <div className="text-red-500 mb-5 text-center">
          <p>{error}</p>
          <Button
            onClick={handleRetry}
            className="mt-2.5 py-2.5 px-3 text-white border-none rounded-md text-[15px] font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
            aria-label="Thử lại"
          >
            Thử lại
          </Button>
        </div>
      )}
      <div className="flex justify-between gap-5 mb-5">
        <div className="p-2.5">
          <label className="text-xl font-bold text-gray-700">
            Lọc theo trạng thái
          </label>
          <Select value={statusFilter} onValueChange={handleFilterChange}>
            <SelectTrigger className="py-2 px-2.5 text-sm w-[200px]">
              <SelectValue placeholder="Tất cả" />
            </SelectTrigger>
            <SelectContent>
              {/* <SelectItem value="all">Tất cả</SelectItem> */}
              {OrderStatus.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {filteredOrders.length === 0 ? (
        <p className="text-center text-gray-600">Không có đơn hàng nào</p>
      ) : (
        <Table className="w-full mb-5">
          <TableHeader>
            <TableRow className="bg-gray-100 hover:bg-gray-100">
              <TableHead className="text-center border border-gray-200 p-2">
                Mã đơn hàng
              </TableHead>
              <TableHead className="text-center border border-gray-200 p-2">
                Khách hàng
              </TableHead>
              <TableHead className="text-center border border-gray-200 p-2">
                Trạng thái
              </TableHead>
              <TableHead className="text-center border border-gray-200 p-2">
                Giá
              </TableHead>
              <TableHead className="text-center border border-gray-200 p-2">
                Ngày đặt
              </TableHead>
              <TableHead className="text-center border border-gray-200 p-2">
                Hành động
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow
                key={order.id}
                className="border border-gray-200 hover:bg-gray-50 [&:nth-child(even)]:bg-gray-50"
              >
                <TableCell className="p-2 border border-gray-200">
                  {order.id}
                </TableCell>
                <TableCell className="p-2 border border-gray-200">
                  {order.user.name}
                </TableCell>
                <TableCell className="p-2 border border-gray-200">
                  {order.status}
                </TableCell>
                <TableCell className="p-2 border border-gray-200">
                  {formatVND(Number(order.price))} <span> VND</span>
                </TableCell>
                <TableCell className="p-2 border border-gray-200">
                  {new Date(order.createdAt).toLocaleDateString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell className="p-2 border border-gray-200">
                  <Button
                    onClick={() => handleOrderDetails(order.id)}
                    className="py-2.5 px-3 text-white border-none rounded-md text-[15px] font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                    aria-label={`Xem chi tiết đơn hàng ${order.id}`}
                  >
                    Chi tiết
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <div className="mt-5">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
    </div>
  );
};

export default AdminOrdersPage;
