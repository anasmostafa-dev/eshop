import { ShieldAlert, Mail, LogOut, Headphones } from "lucide-react";

const DeactivatedAccountView = ({ userData, onLogout, isLoggingOut }) => {
  return (
    <div className="max-w-2xl mx-auto my-8 p-4 sm:p-6 dir-rtl">
      <div className="relative overflow-hidden rounded-3xl bg-white border border-amber-200/90 shadow-xl p-6 sm:p-10 text-center space-y-6">
        {/* لمسة إضاءة خلفية ناعمة */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

        {/* الأيقونة */}
        <div className="relative z-10 mx-auto w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center shadow-xs">
          <ShieldAlert size={32} strokeWidth={2} />
        </div>

        {/* العنوان والرسالة المختصرة */}
        <div className="relative z-10 space-y-2.5 max-w-md mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[11px] font-extrabold text-amber-700">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            الحساب متوقف مؤقتاً
          </span>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            تم إيقاف تفعيل هذا الحساب
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
            حسابك غير نشط حالياً ولا يمكن إجراء التعديلات عليه. لإعادة تفعيله،
            يرجى التواصل مع فريق الدعم.
          </p>
        </div>

        {/* بيانات الحساب المتأثر */}
        {(userData?.email || userData?.name) && (
          <div className="relative z-10 inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-slate-700">
            {userData?.name && <span>{userData.name}</span>}
            {userData?.name && userData?.email && (
              <span className="text-slate-300">•</span>
            )}
            {userData?.email && (
              <span className="inline-flex items-center gap-1.5 font-mono dir-ltr text-slate-600">
                <Mail size={13} className="text-amber-600" />
                {userData.email}
              </span>
            )}
          </div>
        )}

        {/* الأزرار */}
        <div className="relative z-10 pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:support@e-shop.com?subject=طلب%20إعادة%20تفعيل%20الحساب"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition-all shadow-sm active:scale-95"
          >
            <Headphones size={15} />
            <span>التواصل مع الدعم</span>
          </a>

          <button
            type="button"
            disabled={isLoggingOut}
            onClick={onLogout}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 border border-rose-200 text-xs font-extrabold transition-all cursor-pointer active:scale-95"
          >
            <LogOut size={15} />
            <span>{isLoggingOut ? "جاري الخروج..." : "تسجيل الخروج"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeactivatedAccountView;
