import { Link } from "react-router-dom";
import { ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50/50 font-sans text-slate-900 dir-rtl">
      {/* الجانب الإعلاني (يظهر في الشاشات الكبيرة فقط) */}
      <div className="hidden lg:flex lg:col-span-5 bg-primary relative overflow-hidden flex-col justify-between p-12 text-primary-foreground">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-slate-900 opacity-90" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* اللوجو والعلامة */}
        <div className="relative z-10">
          <Link to="/" className="flex justify-between items-center gap-3">
            <img
              src="/E-Shop-icon.png"
              alt="Logo"
              className="w-17 h-17 object-contain"
              loading="lazy"
            />
            <span className="font-black text-2xl tracking-wide"><span class="text-orange-600">E</span>-Shop</span>
          </Link>
        </div>

        {/* النص الترويجي */}
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-amber-300">
            <Sparkles className="w-4 h-4" />
            <span>تجربة تسوق فريدة ومؤمنة 100%</span>
          </div>
          <h1 className="text-4xl font-extrabold leading-tight">
            انضم لأكبر منصة تسوق وإدارة مشتريات
          </h1>
          <p className="text-sm text-slate-200/80 leading-relaxed max-w-md">
            تتبع طلباتك، احفظ منتجاتك المفضلة، واحصل على عروض حصرية ومخصصة لك
            فور تسجيل دخولك.
          </p>
        </div>

        {/* مميزات سريعة */}
        <div className="relative z-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-xs text-slate-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>حماية كاملة للبيانات</span>
          </div>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>دفع آمن وشحن سريع</span>
          </div>
        </div>
      </div>

      {/* جانب النموذج (المنطقة المتغيرة) */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md space-y-6 bg-white p-6 sm:p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
