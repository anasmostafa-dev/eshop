import { ShieldCheck, Lock, RotateCcw, Headphones, Loader2 } from "lucide-react";

const CheckoutSummary = ({
  items = [],
  summary = {},
  isSubmitting = false,
  onConfirmOrder,
}) => {
  const subtotal = Number(summary.subtotal) || 0;
  const discount = Number(summary.discount) || 0;
  const shipping = Number(summary.shipping) || 0;
  const total = Number(summary.total) || 0;

  return (
    <div className="space-y-4 sticky top-4">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-black text-base text-slate-900">ملخص الطلب</h2>
          <span className="text-xs font-bold text-slate-400">
            {items.length} {items.length === 1 ? "منتج" : "منتجات"}
          </span>
        </div>

        {/* Items Mini List */}
        <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <p className="text-xs text-slate-400 font-semibold text-center py-4">
              لا توجد منتجات في العربة حالياً
            </p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 object-contain bg-slate-50 p-1 border border-slate-100 rounded-lg shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-[10px] text-slate-400 font-bold shrink-0">
                    صورة
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {item.title}
                  </p>
                  <p className="text-[10px] text-slate-400 font-semibold">
                    الكمية: {item.quantity}
                  </p>
                </div>

                <span className="text-xs font-black text-slate-900 shrink-0">
                  {(item.price * item.quantity).toLocaleString()} جنيه
                </span>
              </div>
            ))
          )}
        </div>

        {/* Calculations */}
        <div className="space-y-2.5 text-xs font-semibold text-slate-600 border-t border-slate-100 pt-3 mb-5">
          <div className="flex justify-between items-center">
            <span>إجمالي المنتجات</span>
            <span className="font-bold text-slate-900">
              {subtotal.toLocaleString()} جنيه
            </span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between items-center text-emerald-700">
              <span>خصم الكوبون</span>
              <span className="font-extrabold">
                - {discount.toLocaleString()} جنيه
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span>رسوم الشحن</span>
            {shipping === 0 ? (
              <span className="text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded">
                مجاني
              </span>
            ) : (
              <span className="font-bold text-slate-900">
                {shipping.toLocaleString()} جنيه
              </span>
            )}
          </div>
        </div>

        {/* Grand Total */}
        <div className="border-t border-slate-300 pt-3 flex justify-between items-baseline">
          <span className="font-black text-base text-slate-900">
            المجموع الكلي
          </span>
          <div className="text-left">
            <span className="text-xl font-black text-emerald-700">
              {total.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-slate-500 mr-1">جنيه</span>
          </div>
        </div>

        {/* Submit Order CTA */}
        <button
          type="button"
          onClick={onConfirmOrder}
          disabled={isSubmitting || items.length === 0}
          className="w-full bg-primary hover:bg-primary/95 disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-900/20 transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>جاري تأكيد الطلب...</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>تأكيد وإتمام الطلب</span>
            </>
          )}
        </button>

        <p className="text-[10px] text-center text-slate-400 font-medium">
          بالضغط على الزر فإنك توافق على الشروط والأحكام الخاصة بالموقع
        </p>
      </div>

      {/* Guarantees Box */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5 text-[11px] font-bold text-slate-600">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>ضمان استرجاع لمدة 14 يوماً</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>حماية معلوماتك المالية (SSL 256-bit)</span>
        </div>
        <div className="flex items-center gap-2">
          <Headphones className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>دعم مباشر على مدار الساعة</span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSummary;