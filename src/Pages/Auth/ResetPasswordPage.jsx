import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import AuthLayout from "@/components/Utility/AuthLayout";
import toast from "react-hot-toast";
import { clearResetPassword, resetPassword } from "@/Redux/Actions/authAction";

export default function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const emailFromState = location.state?.email || "";

  const [email, setEmail] = useState(emailFromState);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const res = useSelector((state) => state.auth.resetPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      toast.error("من فضلك أدخل البريد الإلكتروني");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("كلمة المرور الجديدة يجب ألا تقل عن 6 أحرف");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("كلمة المرور وتأكيدها غير متطابقين");
      return;
    }

    setIsSubmitting(true);
    dispatch(clearResetPassword());
    await dispatch(
      resetPassword({
        email: cleanEmail,
        newPassword,
      }),
    );
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (!res || isSubmitting) return;

    const isSuccess =
      res.status === "success" ||
      res.status === "Success" ||
      Boolean(res.token);

    if (isSuccess) {
      toast.success("تم تغيير كلمة المرور بنجاح");
      dispatch(clearResetPassword());
      navigate("/", { replace: true });
      return;
    }

    const errorMessage =
      res.errors?.[0]?.msg ||
      res.message ||
      "تعذر تعيين كلمة المرور الجديدة، حاول مرة أخرى";

    toast.error(errorMessage);
    dispatch(clearResetPassword());
  }, [res, isSubmitting, dispatch, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearResetPassword());
    };
  }, [dispatch]);

  return (
    <AuthLayout
      title="تعيين كلمة مرور جديدة"
      subtitle="أدخل كلمة المرور الجديدة لحماية حسابك والحفاظ على أمانه"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {!emailFromState && (
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              disabled={isSubmitting}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-60"
            />
          </div>
        )}

        {/* كلمة المرور الجديدة */}
        <div>
          <label
            htmlFor="newPassword"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            كلمة المرور الجديدة
          </label>
          <div className="relative">
            <input
              id="newPassword"
              type={showPassword ? "text" : "password"}
              dir="ltr"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              disabled={isSubmitting}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-slate-400 hover:text-slate-700 absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label="إظهار أو إخفاء كلمة المرور"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* تأكيد كلمة المرور */}
        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            تأكيد كلمة المرور الجديدة
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              dir="ltr"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              disabled={isSubmitting}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="text-slate-400 hover:text-slate-700 absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer"
              aria-label="إظهار أو إخفاء تأكيد كلمة المرور"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm py-3 rounded-lg shadow-md transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>جاري حفظ كلمة المرور...</span>
            </>
          ) : (
            <span>تغيير كلمة المرور</span>
          )}
        </button>

        <div className="pt-2 text-center">
          <Link
            to="/login"
            className="text-xs font-bold text-slate-500 hover:text-primary transition-colors"
          >
            العودة إلى تسجيل الدخول
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
