import { Tag, Check } from "lucide-react";

const CouponItem = ({ coupon, onApply, isApplied }) => {
  return (
    <div
      className={`p-4 rounded-xl border transition-all ${
        isApplied
          ? "border-emerald-500 bg-emerald-50/50"
          : "border-slate-200 hover:border-slate-300 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-slate-900">
              {coupon.title}
            </span>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
              {coupon.code}
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {coupon.description}
          </p>
          <button className="text-[11px] font-semibold text-slate-400 hover:text-slate-600 underline cursor-pointer pt-1 block">
            تطبق الشروط والأحكام
          </button>
        </div>

        <div className="flex flex-col items-end gap-3 shrink-0">
          <div className="text-left">
            <span className="text-base font-black text-emerald-600 flex items-center gap-0.5">
              <Tag className="w-4 h-4" />
              {coupon.discountText}
            </span>
          </div>

          <button
            onClick={() => onApply(coupon.code)}
            disabled={isApplied}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
              isApplied
                ? "bg-emerald-600 text-white cursor-default"
                : "bg-slate-900 text-white hover:bg-slate-800"
            }`}
          >
            {isApplied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                تم التطبيق
              </>
            ) : (
              "تطبيق الكوبون"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CouponItem;
