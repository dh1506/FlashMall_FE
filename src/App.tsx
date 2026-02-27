import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./components/context/CartContext";
import Navbar from "./components/common/Navbar";
import Home from "./pages/Home";
import ProductDetailsPage from "./pages/ProductDetails";
import Footer from "./components/common/Footer";
import CategoryListPage from "./pages/CategoryList";
import CategoryProductsPage from "./pages/CategoryProduct";
import CartPage from "./pages/Cart";
import RegisterPage from "./pages/Register";
import LoginPage from "./pages/Login";
import { AdminRoute, ProtectedRoute } from "./service/Guard";
import ProfilePage from "./pages/Profile";
import AddressPage from "./pages/Address";
import AdminPage from "./components/admin/AdminPage";
import AdminCategoryPage from "./components/admin/AdminCategory";
import AddCategory from "./components/admin/AddCategory";
import EditCategory from "./components/admin/EditCategory";
import AdminProductPage from "./components/admin/AdminProduct";
import AddProductPage from "./components/admin/AddProduct";
import EditProductPage from "./components/admin/EditProduct";
import AdminOrdersPage from "./components/admin/AdminOrder";
import AdminOrderDetailsPage from "./components/admin/AdminOrderDetails";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        {/* Layout cha */}
        <div className="min-h-screen flex flex-col">
          <Navbar />
          {/* Nội dung chính */}
          <main className="flex-grow">
            <Routes>
              {/* OUR ROUTES */}
              <Route path="/" element={<Home />} />
              <Route
                path="/product/:productId"
                element={<ProductDetailsPage />}
              />
              <Route path="/categories" element={<CategoryListPage />} />
              <Route
                path="/category/:categoryId"
                element={<CategoryProductsPage />}
              />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />

              <Route
                path="/profile"
                element={<ProtectedRoute element={ProfilePage} />}
              />
              <Route
                path="/add-address"
                element={<ProtectedRoute element={AddressPage} />}
              />
              <Route
                path="/edit-address"
                element={<ProtectedRoute element={AddressPage} />}
              />
              {/* <Route
                path="/order/:orderItemId"
                element={}
              /> */}
              <Route
                path="/admin"
                element={<AdminRoute element={AdminPage} />}
              />
              <Route
                path="/admin/categories"
                element={<AdminRoute element={AdminCategoryPage} />}
              />
              <Route
                path="/admin/add-category"
                element={<AdminRoute element={AddCategory} />}
              />
              <Route
                path="/admin/edit-category/:categoryId"
                element={<AdminRoute element={EditCategory} />}
              />
              <Route
                path="/admin/products"
                element={<AdminRoute element={AdminProductPage} />}
              />
              <Route
                path="/admin/add-product"
                element={<AdminRoute element={AddProductPage} />}
              />
              <Route
                path="/admin/edit-product/:productId"
                element={<AdminRoute element={EditProductPage} />}
              />

              <Route
                path="/admin/orders"
                element={<AdminRoute element={AdminOrdersPage} />}
              />
              <Route
                path="/admin/order-details/:itemId"
                element={<AdminRoute element={AdminOrderDetailsPage} />}
              />
            </Routes>
          </main>
          {/* Footer luôn ở dưới */}
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
