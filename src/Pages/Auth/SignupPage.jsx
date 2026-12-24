import { Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import AuthLayout from "@/components/Utility/AuthLayout";
import useAuth from "@/components/Custom-Hook/Auth/SignupHook";

export default function RegisterPage() {
  const [
    showPassword,
    setShowPassword,
    handleChange,
    handleSubmit,
    formData,
    getFieldError,
    loading,
    errorMsg,
  ] = useAuth();

  return (
    <AuthLayout
      title="إنشاء حساب جديد"
      subtitle="انضم إلينا واستمتع بتجربة تسوق فريدة"
    >
      <form className="space-y-3.5" onSubmit={handleSubmit}>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            الاسم
          </label>
          <div className="relative">
            <input
              value={formData.name}
              onChange={handleChange}
              name="name"
              type="text"
              placeholder="الاسم بالكامل"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 pr-10 text-xs sm:text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
            />
            <User className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
          {getFieldError("name") && (
            <p className="text-red-500 text-[11px] mt-1">
              {getFieldError("name")}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            البريد الإلكتروني
          </label>
          <div className="relative">
            <input
              value={formData.email}
              onChange={handleChange}
              name="email"
              type="email"
              placeholder="name@example.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 pr-10 text-xs sm:text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
            />
            <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
          {getFieldError("email") && (
            <p className="text-red-500 text-[11px] mt-1">
              {getFieldError("email")}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            كلمة المرور
          </label>
          <div className="relative">
            <input
              value={formData.password}
              onChange={handleChange}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 pr-10 text-xs sm:text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
            />
            <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {getFieldError("password") && (
            <p className="text-red-500 text-[11px] mt-1">
              {getFieldError("password")}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            تأكيد كلمة المرور
          </label>
          <div className="relative">
            <input
              value={formData.passwordConfirm}
              onChange={handleChange}
              name="passwordConfirm"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 pr-10 text-xs sm:text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
            />
            <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {getFieldError("passwordConfirm") && (
            <p className="text-red-500 text-[11px] mt-1">
              {getFieldError("passwordConfirm")}
            </p>
          )}
        </div>

        {errorMsg && (
          <p className="text-red-500 text-xs font-medium">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm py-3 rounded-lg shadow-md transition-all cursor-pointer mt-2"
        >
          {loading ? "جاري التسجيل..." : "إنشاء حساب"}
        </button>
      </form>

      <div className="text-center pt-3 border-t border-slate-100">
        <p className="text-xs text-slate-500 font-medium">
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="text-primary font-bold hover:underline">
            تسجيل الدخول
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
