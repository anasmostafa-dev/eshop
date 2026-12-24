import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";

const getDefaultRouteByRole = (role) => {
  if (role === "admin" || role === "manager") {
    return "/admin/dashboard";
  }
  return "/account/orders";
};

const ProtectedRoute = ({ children, allowedRoles = [], guestOnly = false }) => {
  const location = useLocation();

  const { user, isAuthChecked, loading } = useSelector((state) => {
    const auth = state.auth || {};
    return {
      user: auth.user || null,
      isAuthChecked: Boolean(auth.isAuthChecked),
      loading: Boolean(auth.loading),
    };
  });

  // ننتظر انتهاء فحص الجلسة الأولي من السيرفر حتى لا يتم تحويل المستخدم خطأً عند عمل Refresh
  if (!isAuthChecked || (loading && !user)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // صفحات الزوار فقط (مثل Login / Signup / ForgotPassword)
  if (guestOnly) {
    if (user) {
      const fromPath = location.state?.from?.pathname;
      const targetPath =
        fromPath && !fromPath.startsWith("/login")
          ? fromPath
          : getDefaultRouteByRole(user.role);
      return <Navigate to={targetPath} replace />;
    }
    return children || null;
  }

  // الصفحات المحمية تتطلب مستخدماً مسجل الدخول
  if (!user || user.isActive === false) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // التحقق من الصلاحيات (Role-Based Access Control)
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to={getDefaultRouteByRole(user.role)} replace />;
  }

  return children || null;
};

export default ProtectedRoute;
