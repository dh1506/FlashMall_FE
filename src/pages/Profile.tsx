import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ApiService from "@/service/ApiService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Pagination from "@/components/common/Pagination";
import { formatVND } from "@/utils/FormatVND";

// Define interfaces
interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface Product {
  id: string | number;
  name: string;
  imageUrl?: string;
}

interface OrderItem {
  id: string | number;
  product: Product;
  status: string;
  quantity: number;
  price: number;
}

interface UserInfo {
  name: string;
  email: string;
  phoneNumber: string;
  address?: Address;
  orderItemsList: OrderItem[];
}

/**
 * Component ProfilePage hiển thị thông tin hồ sơ người dùng, địa chỉ và lịch sử đơn hàng.
 *
 * @returns JSX.Element Trang hồ sơ người dùng.
 */
const ProfilePage: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  /**
   * Lấy thông tin người dùng từ API khi component được mount.
   */
  useEffect(() => {
    fetchUserInfo();
  }, []);

  /**
   * Gọi API để lấy thông tin người dùng.
   */
  const fetchUserInfo = async () => {
    try {
      const response = await ApiService.getLoggedInUserInfo();
      setUserInfo(response.user);
    } catch (error: any) {
      setError(
        error.response?.data?.message ||
          error.message ||
          "Không thể lấy thông tin người dùng"
      );
    }
  };

  /**
   * Điều hướng đến trang chỉnh sửa hoặc thêm địa chỉ.
   */
  const handleAddressClick = () => {
    navigate(userInfo?.address ? "/edit-address" : "/add-address");
  };

  /**
   * Điều hướng đến trang chi tiết đơn hàng.
   *
   * @param orderId - ID của đơn hàng.
   */
  const handleOrderClick = (orderId: string | number) => {
    navigate(`/order/${orderId}`);
  };

  if (!userInfo) {
    return (
      <div className="max-w-4xl mx-auto my-[50px] p-5">
        <Skeleton className="h-8 w-1/2 mx-auto mb-5" />
        <Skeleton className="h-6 w-3/4 mb-2.5" />
        <Skeleton className="h-6 w-3/4 mb-2.5" />
        <Skeleton className="h-6 w-3/4 mb-2.5" />
        <Skeleton className="h-8 w-1/4 mb-5" />
        <Skeleton className="h-24 w-full mb-2.5" />
      </div>
    );
  }

  const orderItemsList = userInfo.orderItemsList || [];
  const totalPages = Math.ceil(orderItemsList.length / itemsPerPage);
  const paginatedOrders = orderItemsList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="max-w-4xl mx-auto my-[50px] p-5 border border-gray-300 rounded-xl">
      <h2 className="text-center text-3xl font-extrabold mb-5">
        Chào mừng {userInfo.name}
      </h2>

      {error ? (
        <p className="text-center text-lg text-red-500 mt-5">{error}</p>
      ) : (
        <div>
          <Card className="mb-5">
            <CardHeader>
              <h3 className="text-3xl font-bold">Thông tin cá nhân</h3>
            </CardHeader>
            <CardContent>
              <p className="mb-2.5">
                <strong className="text-brand-orange text-xl">Tên: </strong>
                {userInfo.name}
              </p>
              <p className="mb-2.5">
                <strong className="text-brand-orange text-xl">Email: </strong>
                {userInfo.email}
              </p>
              <p className="mb-2.5">
                <strong className="text-brand-orange text-xl">
                  Số điện thoại:{" "}
                </strong>
                {userInfo.phoneNumber}
              </p>
            </CardContent>
          </Card>

          <Card className="mb-5">
            <CardHeader>
              <h3 className="text-3xl font-bold">Địa chỉ</h3>
            </CardHeader>
            <CardContent>
              {userInfo.address ? (
                <div>
                  <p className="mb-2.5">
                    <strong className="text-brand-orange text-xl">
                      Đường:{" "}
                    </strong>
                    {userInfo.address.street}
                  </p>
                  <p className="mb-2.5">
                    <strong className="text-brand-orange text-xl">
                      Thành phố:{" "}
                    </strong>
                    {userInfo.address.city}
                  </p>
                  <p className="mb-2.5">
                    <strong className="text-brand-orange text-xl">
                      Tỉnh:{" "}
                    </strong>
                    {userInfo.address.state}
                  </p>
                  <p className="mb-2.5">
                    <strong className="text-brand-orange text-xl">
                      Mã bưu điện:{" "}
                    </strong>
                    {userInfo.address.zipCode}
                  </p>
                  <p className="mb-2.5">
                    <strong className="text-brand-orange text-xl">
                      Quốc gia:{" "}
                    </strong>
                    {userInfo.address.country}
                  </p>
                </div>
              ) : (
                <p className="text-gray-600">Không có thông tin địa chỉ</p>
              )}
              <Button
                onClick={handleAddressClick}
                className="my-2.5 py-3 px-4 text-white border border-white rounded-md text-xl font-bold bg-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300"
                aria-label={
                  userInfo.address ? "Chỉnh sửa địa chỉ" : "Thêm địa chỉ"
                }
              >
                {userInfo.address ? "Chỉnh sửa địa chỉ" : "Thêm địa chỉ"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-3xl font-bold">Lịch sử đơn hàng</h3>
            </CardHeader>
            <CardContent>
              {paginatedOrders.length === 0 ? (
                <p className="text-gray-600 text-center">
                  Không có đơn hàng nào
                </p>
              ) : (
                <ul className="list-none p-0 flex flex-col gap-5">
                  {paginatedOrders.map((order) => (
                    <li
                      key={order.id}
                      className="border border-gray-300 rounded-md p-2.5 flex items-center cursor-pointer hover:bg-gray-100 transition-colors duration-300"
                      onClick={() => handleOrderClick(order.id)}
                      role="button"
                      aria-label={`Xem chi tiết đơn hàng ${order.product.name}`}
                    >
                      <img
                        src={order.product?.imageUrl || "/fallback-image.png"}
                        alt={order.product.name}
                        className="w-20 h-20 object-cover rounded-md mr-5"
                      />
                      <div className="flex-grow">
                        <p className="mb-1 text-gray-600">
                          <strong className="text-brand-orange text-xl">
                            Tên sản phẩm:{" "}
                          </strong>
                          {order.product.name}
                        </p>
                        <p className="mb-1 text-gray-600">
                          <strong className="text-brand-orange text-xl">
                            Trạng thái:{" "}
                          </strong>
                          {order.status}
                        </p>
                        <p className="mb-1 text-gray-600">
                          <strong className="text-brand-orange text-xl">
                            Số lượng:{" "}
                          </strong>
                          {order.quantity}
                        </p>
                        <p className="mb-1 text-gray-600">
                          <strong className="text-brand-orange text-xl">
                            Giá:{" "}
                          </strong>
                          {formatVND(order.price)} <span> VND</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => setCurrentPage(page)}
              />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
