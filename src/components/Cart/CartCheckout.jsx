import { useState } from "react";
import { ArrowLeft, Tag, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const CartCheckout = ({
  summary,
  onOpenCouponsModal,
  appliedCoupon,
  onApplyCouponCode,
  onRemoveCoupon,
}) => {
  const [couponInput, setCouponInput] = useState("");

  const handleApply = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      onApplyCouponCode(couponInput.trim().toUpperCase());
      setCouponInput("");
    }
  };

  return (
    <div className="space-y-4 sticky top-4">
      {/* 1. ملخص الطلب */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-black text-base text-slate-900">ملخص الطلب</h2>
          <span className="text-xs font-bold text-slate-400">
            {summary.itemCount} منتجات
          </span>
        </div>

        <div className="space-y-2.5 text-xs font-semibold text-slate-600">
          <div className="flex justify-between items-center">
            <span>المجموع الفرعي</span>
            <span className="font-bold text-slate-900">
              {summary.subtotal.toLocaleString()} ج.م
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span>رسوم الشحن</span>
            {summary.shipping === 0 ? (
              <span className="text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded">
                مجاناً
              </span>
            ) : (
              <span className="font-bold text-slate-900">
                {summary.shipping} ج.م
              </span>
            )}
          </div>

          {summary.discount > 0 && (
            <div className="flex justify-between items-center text-emerald-600 font-bold bg-emerald-50/60 p-2 rounded-xl border border-emerald-100">
              <span className="flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                الخصم المطبق ({appliedCoupon})
              </span>
              <span>- {summary.discount.toLocaleString()} ج.م</span>
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 pt-3 flex justify-between items-baseline">
          <div>
            <span className="block font-black text-base text-slate-900">
              المجموع
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              شامل الضريبة المضافة
            </span>
          </div>
          <div className="text-left">
            <span className="text-xl font-black text-slate-900">
              {summary.total.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-slate-500 mr-1">ج.م</span>
          </div>
        </div>

        <Link to="/order/checkout">
          <button className="w-full bg-primary hover:bg-primary/95 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 cursor-pointer group">
            <span>إتمام الشراء</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </button>
        </Link>
      </div>

      {/* 2. مربع الكوبون والعروض */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <label className="font-extrabold text-xs text-slate-800 block">
          عندك كود خصم؟
        </label>

        {appliedCoupon ? (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>الكود متفعل: {appliedCoupon}</span>
            </div>
            <button
              onClick={onRemoveCoupon}
              className="text-red-600 font-bold text-[11px] hover:underline cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        ) : (
          <form onSubmit={handleApply} className="flex gap-2">
            <input
              type="text"
              placeholder="ادخل كود الخصم..."
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none uppercase font-bold text-slate-800 placeholder:font-normal"
            />
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
            >
              تطبيق
            </button>
          </form>
        )}

        <button
          onClick={onOpenCouponsModal}
          className="w-full py-2.5 px-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            مشاهدة العروض المتاحة
          </span>
          <span className="text-[10px] bg-primary text-white font-extrabold px-2 py-0.5 rounded-full">
            جديد
          </span>
        </button>
      </div>

      {/* Trust Badges */}
      <div className="flex items-center justify-center gap-4 text-[11px] font-semibold text-slate-400 py-1">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
          دفع آمن 100%
        </span>
        <span>•</span>
        <span>إرجاع مجاني</span>
      </div>
    </div>
  );
};

export default CartCheckout;
