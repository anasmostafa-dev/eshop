import AuthLayout from "@/components/Utility/AuthLayout";
import {
  forgotPassword,
  resetForgotPassword,
  resetVerifyResetCode,
  verifyResetCode,
} from "@/Redux/Actions/authAction";
import { Loader2, RotateCcw } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

const CODE_LENGTH = 6;

export default function VerifyCodePage() {
  const [code, setCode] = useState(Array(CODE_LENGTH).fill(""));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const inputsRef = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const email = location.state?.email || "";
  const res = useSelector((state) => state.auth.verifyResetCode);

  const fullCode = code.join("");

  const handleChange = (rawValue, index) => {
    const cleanValue = rawValue.replace(/\D/g, "");
    if (!cleanValue) {
      const updated = [...code];
      updated[index] = "";
      setCode(updated);
      return;
    }

    const digits = cleanValue.slice(0, CODE_LENGTH - index).split("");
    const updated = [...code];
    digits.forEach((digit, offset) => {
      updated[index + offset] = digit;
    });
    setCode(updated);

    const nextIndex = Math.min(index + digits.length, CODE_LENGTH - 1);
    inputsRef.current[nextIndex]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);

    if (!pastedDigits) return;

    const updated = Array(CODE_LENGTH).fill("");
    pastedDigits.split("").forEach((digit, idx) => {
      updated[idx] = digit;
    });
    setCode(updated);

    const focusIdx = Math.min(pastedDigits.length - 1, CODE_LENGTH - 1);
    inputsRef.current[focusIdx]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (fullCode.length !== CODE_LENGTH) {
      toast.error("من فضلك أدخل الكود المكون من 6 أرقام كاملاً");
      return;
    }
    setIsSubmitting(true);
    dispatch(resetVerifyResetCode());

    await dispatch(verifyResetCode({ resetCode: fullCode }));
    setIsSubmitting(false);
  };

  const handleResend = async () => {
    if (!email) {
      toast.error("ارجع لصفحة نسيت كلمة المرور لإدخال البريد الإلكتروني");
      navigate("/forgot-password");
      return;
    }

    setIsResending(true);
    dispatch(resetForgotPassword());
    await dispatch(forgotPassword({ email }));
    toast.success("تم إرسال رمز تحقق جديد إلى بريدك الإلكتروني");
    setCode(Array(CODE_LENGTH).fill(""));
    inputsRef.current[0]?.focus();
    setIsResending(false);
  };

  useEffect(() => {
    if (!res || isSubmitting) return;

    const isSuccess =
      res.status === "Success" ||
      (typeof res.message === "string" &&
        res.message.toLowerCase().includes("verified"));

    if (isSuccess) {
      toast.success(res.message || "تم التحقق من الكود بنجاح");
      navigate("/reset-password", {
        state: { resetCode: fullCode },
      });
      dispatch(resetVerifyResetCode());
      return;
    }

    const errorMessage =
      res.errors?.[0]?.msg || res.message || "الكود غير صحيح أو منتهي الصلاحية";

    toast.error(errorMessage);
    dispatch(resetVerifyResetCode());
  }, [res, isSubmitting, dispatch, navigate, email, fullCode]);

  useEffect(() => {
    return () => {
      dispatch(resetVerifyResetCode());
    };
  }, [dispatch]);

  return (
    <AuthLayout
      title="التحقق من الكود"
      subtitle={
        email
          ? `أدخل الكود المكون من 6 أرقام الذي أرسلناه إلى ${email}`
          : "أدخل الكود المكون من 6 أرقام الذي أرسلناه إلى بريدك الإلكتروني"
      }
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div
          dir="ltr"
          onPaste={handlePaste}
          className="flex justify-between items-center gap-1.5 sm:gap-2"
        >
          {code.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputsRef.current[idx] = el)}
              type="text"
              inputMode="numeric"
              autoComplete={idx === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              disabled={isSubmitting}
              aria-label={`الرقم ${idx + 1}`}
              onChange={(e) => handleChange(e.target.value, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="w-10 h-12 sm:w-11 sm:h-13 text-center text-lg font-black text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-60"
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || fullCode.length !== CODE_LENGTH}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm py-3 rounded-lg shadow-md transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>جاري التحقق...</span>
            </>
          ) : (
            <span>تأكيد الكود</span>
          )}
        </button>

        <div className="flex items-center justify-between text-xs font-bold pt-1">
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending || isSubmitting}
            className="inline-flex items-center gap-1.5 text-primary hover:underline cursor-pointer disabled:opacity-50"
          >
            <RotateCcw
              className={`w-3.5 h-3.5 ${isResending ? "animate-spin" : ""}`}
            />
            <span>{isResending ? "جاري الإرسال..." : "إعادة إرسال الكود"}</span>
          </button>

          <Link
            to="/forgot-password"
            className="text-slate-500 hover:text-slate-800 transition-colors"
          >
            تغيير البريد الإلكتروني
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
