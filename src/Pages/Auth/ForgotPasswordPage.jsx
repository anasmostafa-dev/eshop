import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, Loader2 } from "lucide-react";
import AuthLayout from "@/components/Utility/AuthLayout";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  forgotPassword,
  resetForgotPassword,
} from "@/Redux/Actions/authAction";

export default function ForgotPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const res = useSelector((state) => state.auth.forgotPassword);

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("من فضلك أدخل البريد الإلكتروني");
      return;
    }
    setIsSubmitting(true);
    dispatch(resetForgotPassword());
    await dispatch(forgotPassword({ email: email.trim() }));
    setIsSubmitting(false);

    navigate("/verify-code");
  };

  useEffect(() => {
    if (!res || isSubmitting) return;
    const isSuccess =
      res.status === "Success" ||
      (typeof res.message === "string" &&
        res.message.toLowerCase().includes("reset code"));

    if (isSuccess) {
      toast.success(res.message || "تم إرسال رمز التحقق إلى بريدك الإلكتروني");
      navigate("/verify-code", { state: { email: email.trim() } });
      dispatch(resetForgotPassword());
      return;
    }

    const errorMessage =
      res.errors?.[0]?.msg || "تعذر إرسال رمز التحقق، حاول مرة أخرى";
    toast.error(errorMessage);
    dispatch(resetForgotPassword());
  }, [res, isSubmitting, dispatch, navigate, email]);

  useEffect(() => {
    return () => {
      dispatch(resetForgotPassword());
    };
  }, [dispatch]);

  return (
    <AuthLayout
      title="استعادة كلمة المرور"
      subtitle="أدخل بريدك الإلكتروني وسنرسل لك كود التحقق لاستعادة الحساب"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-bold text-slate-700 mb-1.5"
          >
            البريد الإلكتروني
          </label>
          <div className="relative">
            <input
              id="email"
              value={email}
              onChange={handleChange}
              type="email"
              placeholder="name@example.com"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-3 pr-10 text-xs sm:text-sm focus:outline-none focus:border-primary focus:bg-white transition-all"
            />
            <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 px-4 text-sm font-bold text-primary-foreground hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>جاري الإرسال...</span>
            </>
          ) : (
            <span>إرسال رمز التحقق</span>
          )}
        </button>
      </form>

      <div className="text-center pt-3">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>العودة لصفحة تسجيل الدخول</span>
        </Link>
      </div>
    </AuthLayout>
  );
}
