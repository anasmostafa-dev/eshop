/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import AuthLayout from "@/components/Utility/AuthLayout";
import { useDispatch, useSelector } from "react-redux";
import {
  getLoggedUser,
  loginUser,
  resetLoginUser,
} from "@/Redux/Actions/authAction";
import toast from "react-hot-toast";

const INITIAL_FORM = {
  email: "",
  password: "",
};
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toastIdRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginRes = useSelector((state) => state.auth.loginUser);
  const loading = useSelector((state) => state.auth.loading);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const validateForm = () => {
    if (!formData.email.trim()) return "البريد الإلكتروني مطلوب";
    if (!formData.password) return "كلمة المرور مطلوبة";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    dispatch(resetLoginUser());
    toastIdRef.current = toast.loading("جاري تسجيل الدخول...");
    setIsSubmitted(true);

    await dispatch(loginUser(formData));
  };

  useEffect(() => {
    if (!isSubmitted || loading || !loginRes) return;

    const handleLoginResult = async () => {
      const isSuccess = loginRes?.status === "success";

      if (isSuccess) {
        const currentToastId = toastIdRef.current;
        toastIdRef.current = null;
        setIsSubmitted(false);

        if (currentToastId) {
          toast.dismiss(currentToastId);
        }
        toast.success("تم تسجيل الدخول بنجاح");

        navigate("/", { replace: true });
        dispatch(resetLoginUser());
        dispatch(getLoggedUser());
      } else {
        const serverMsg =
          loginRes?.message || "البريد الإلكتروني أو كلمة المرور غير صحيحة";
        const currentToastId = toastIdRef.current;
        toastIdRef.current = null;
        setIsSubmitted(false);

        if (currentToastId) {
          toast.dismiss(currentToastId);
        }
        toast.error(serverMsg);
        setErrorMsg(serverMsg);
        dispatch(resetLoginUser());
      }
    };
    handleLoginResult();
  }, [loginRes, loading, isSubmitted, navigate, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetLoginUser());
    };
  }, [dispatch]);

  const fieldErrors = loginRes?.errors ?? loginRes?.data?.errors ?? [];
  const getFieldError = (field) =>
    fieldErrors.find((item) => item.path === field)?.msg || "";

  return (
    <AuthLayout title="مرحباً بعودتك!" subtitle="أدخل بيانات حسابك للمتابعة">
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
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
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-slate-700">
              كلمة المرور
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-primary hover:underline"
            >
              نسيت كلمة المرور؟
            </Link>
          </div>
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

        {errorMsg && (
          <p className="text-red-500 text-xs font-medium">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          <ArrowRight className="w-4 h-4 rotate-180" />
        </button>
      </form>

      <div className="text-center pt-4 border-t border-slate-100">
        <p className="text-xs text-slate-500 font-medium">
          ليس لديك حساب؟{" "}
          <Link to="/signup" className="text-primary font-bold hover:underline">
            إنشاء حساب جديد
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
