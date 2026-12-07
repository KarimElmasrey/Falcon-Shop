
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();

  // 1. انتظر التحقق من حالة تسجيل الدخول
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center text-white">
        <p className="text-cyan-400 animate-pulse">
          Checking authentication...
        </p>
      </div>
    );
  }

  // 2. لو المستخدم مش مسجل دخول
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. لو الصفحة محتاجة Role معين
  // والمستخدم مش عنده الصلاحية المطلوبة
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // 4. السماح بالدخول
  return <Outlet />;
}
