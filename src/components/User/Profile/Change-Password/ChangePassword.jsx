/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import {
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  Save,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const INITIAL_PASSWORD_FORM = {
  currentPassword: "",
  password: "",
  passwordConfirm: "",
};

const ChangePassword = ({
  onSubmit,
  isLoading = false,
  resetTrigger = false,
}) => {
  const [formData, setFormData] = useState(INITIAL_PASSWORD_FORM);

  // حالات إظهار/إخفاء كلمة المرور لكل حقل
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (resetTrigger) {
      setFormData(INITIAL_PASSWORD_FORM);
      setErrorMessage("");
    }
  }, [resetTrigger]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      setErrorMessage("كلمة المرور الجديدة يجب أن لا تقل عن 6 أحرف");
      return;
    }

    if (formData.password !== formData.passwordConfirm) {
      setErrorMessage("كلمة المرور الجديدة وتأكيدها غير متطابقين");
      return;
    }

    if (onSubmit) {
      onSubmit({
        currentPassword: formData.currentPassword,
        password: formData.password,
        passwordConfirm: formData.passwordConfirm,
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6 text-right dir-rtl">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-800" />
          <span>تغيير كلمة المرور</span>
        </h3>
        <span className="text-xs font-semibold text-slate-400">
          حماية أمان الحساب
        </span>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold animate-in fade-in">
          <AlertCircle size={16} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* كلمة المرور الحالية */}
        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
            كلمة المرور الحالية
          </label>
          <div className="relative">
            <KeyRound className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type={showCurrent ? "text" : "password"}
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              required
              placeholder="أدخل كلمة المرور الحالية"
              className="w-full pr-10 pl-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-800 focus:bg-white transition-all dir-ltr text-right"
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute left-3.5 top-3 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* كلمة المرور الجديدة */}
        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
            كلمة المرور الجديدة
          </label>
          <div className="relative">
            <Lock className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type={showNew ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="أدخل كلمة المرور الجديدة (6 أحرف على الأقل)"
              className="w-full pr-10 pl-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-800 focus:bg-white transition-all dir-ltr text-right"
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute left-3.5 top-3 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* تأكيد كلمة المرور الجديدة */}
        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
            تأكيد كلمة المرور الجديدة
          </label>
          <div className="relative">
            <Lock className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type={showConfirm ? "text" : "password"}
              name="passwordConfirm"
              value={formData.passwordConfirm}
              onChange={handleChange}
              required
              placeholder="أعد كتابة كلمة المرور الجديدة"
              className="w-full pr-10 pl-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-800 focus:bg-white transition-all dir-ltr text-right"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute left-3.5 top-3 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end pt-3">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-all shadow-md cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <Save size={15} />
            <span>{isLoading ? "جاري الحفظ..." : "حفظ كلمة المرور"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
