import { Navigate, Route, Routes, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import "./App.css";

import HomePage from "./Pages/Home/HomePage";
import NavBarLogin from "./components/Utility/NavBarLogin";
import CategoryBar from "./components/Utility/CategoryBar";
import Footer from "./components/Utility/Footer";
import LoginPage from "./Pages/Auth/LoginPage";
import RegisterPage from "./Pages/Auth/SignupPage";
import ForgotPasswordPage from "./Pages/Auth/ForgotPasswordPage";
import VerifyCodePage from "./Pages/Auth/VerifyCodePage";
import ResetPasswordPage from "./Pages/Auth/ResetPasswordPage";
import CategoryPage from "./Pages/Category/CategoryPage";
import BrandPage from "./Pages/Brand/BrandPage";
import ShopProductPage from "./Pages/Product/ShopProductPage";
import ProductDetailsPage from "./Pages/Product/ProductDetailsPage";
import ReviewsPage from "./Pages/Review/ReviewsPage";
import CartPage from "./Pages/Cart/CartPage";
import Checkout from "./components/Checkout/Checkout";
import AdminLayout from "./components/Admin/AdminLayout";
import DashboardPage from "./Pages/Admin/Dashboard/DashboardPage";
import OrdersPage from "./Pages/Admin/Orders Management/OrdersPage";
import ProductsPage from "./Pages/Admin/Products Management/ProductsPage";
import AdminReviewsPage from "./Pages/Admin/Reviews Management/AdminReviewPage";
import SalesReportPage from "./Pages/Admin/Report Sales/SalesReportPage";
import MainCategoriesPage from "./Pages/Admin/Categories Management/MainCategoriesPage";
import SubCategoriesPage from "./Pages/Admin/Categories Management/SubCategoriesPage";
import BrandsPage from "./Pages/Admin/Brands Management/BrandsPage";
import CouponsPage from "./Pages/Admin/Coupons Management/CouponsPage";
import InventoryPage from "./Pages/Admin/Inventory Management/InventoryPage";
import UsersPage from "./Pages/Admin/Users Management/UsersPage";
import AuditLogsPage from "./Pages/Admin/Audit Logs/AuditLogsPage";
import UserLayout from "./components/User/UserLayout";
import UserOrdersPage from "./Pages/User/UserOrdersPage";
import UserOrderDetails from "./components/User/Orders/UserOrderDetails";
import UserWishlistPage from "./Pages/User/UserWishlistPage";
import UserAddressesPage from "./Pages/User/UserAddressesPage";
import UserProfile from "./Pages/User/UserProfile";
import ChangePasswordPage from "./Pages/User/ChangePasswordPage";
import ScrollToTop from "./components/Utils/ScrollToTop";
import AppToaster from "./components/Custom-Hook/Toaster";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getLoggedUser } from "./Redux/Actions/authAction";
import { getUserWishlist } from "./Redux/Actions/wishlistAction";
import OrderDetail from "./components/Admin/Orders Management/OrderDetail";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.2, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);

// Layout خاص بصفحات المتجر العامة
const MainLayout = () => {
  const location = useLocation();

  return (
    <div>
      <header className="sticky top-0 z-50 w-full">
        <NavBarLogin />
        <CategoryBar />
      </header>
      <AnimatePresence mode="wait">
        <PageWrapper key={location.pathname}>
          <Outlet />
        </PageWrapper>
      </AnimatePresence>

      <Footer />
    </div>
  );
};

function App() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, isAuthChecked } = useSelector((state) => state.auth || {});

  useEffect(() => {
    dispatch(getLoggedUser()).catch(() => {});
  }, [dispatch]);

  useEffect(() => {
    if (isAuthChecked && user?._id) {
      dispatch(getUserWishlist());
    }
  }, [dispatch, isAuthChecked, user?._id]);

  return (
    <>
      <AppToaster />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* ================= Public Routes ================= */}
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route
              path="/login"
              element={
                <ProtectedRoute guestOnly>
                  <LoginPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <ProtectedRoute guestOnly>
                  <RegisterPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/forgot-password"
              element={
                <ProtectedRoute guestOnly>
                  <ForgotPasswordPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/verify-code"
              element={
                <ProtectedRoute guestOnly>
                  <VerifyCodePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reset-password"
              element={
                <ProtectedRoute guestOnly>
                  <ResetPasswordPage />
                </ProtectedRoute>
              }
            />
            <Route path="/all-category" element={<CategoryPage />} />
            <Route path="/all-brands" element={<BrandPage />} />
            <Route path="/products" element={<ShopProductPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/all-reviews" element={<ReviewsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route
              path="/order/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* =================ERP Admin================= */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin", "manager"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />

            {/* 1. النظام العام */}
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="profile" element={<UserProfile />} />

            {/* 2. التجارة والمبيعات */}
            <Route path="orders" element={<OrdersPage />} />
            <Route path="orders/:id" element={<OrderDetail />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="reviews" element={<AdminReviewsPage />} />
            <Route path="reports" element={<SalesReportPage />} />
            <Route path="categories/main" element={<MainCategoriesPage />} />
            <Route path="categories/sub" element={<SubCategoriesPage />} />
            <Route path="brands" element={<BrandsPage />} />
            <Route path="coupons" element={<CouponsPage />} />

            {/* 3. المخزن */}
            <Route path="inventory" element={<InventoryPage />} />

            {/* 4. الصلاحيات والنظام */}
            <Route path="users" element={<UsersPage />} />
            <Route path="logs" element={<AuditLogsPage />} />
          </Route>

          {/* =================ERP User================= */}
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/account/orders" replace />} />
            <Route path="orders" element={<UserOrdersPage />} />
            <Route path="orders/:id" element={<UserOrderDetails />} />
            <Route path="wishlist" element={<UserWishlistPage />} />
            <Route path="addresses" element={<UserAddressesPage />} />
            <Route path="profile" element={<UserProfile />} />
            <Route path="change-password" element={<ChangePasswordPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
