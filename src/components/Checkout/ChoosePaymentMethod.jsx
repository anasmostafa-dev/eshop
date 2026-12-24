import { CreditCard, ShieldCheck, Banknote } from "lucide-react";

const ChoosePaymentMethod = ({ selectedMethod, onSelectMethod }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-slate-700" />
          <span>2. وسيلة الدفع الآمن</span>
        </h2>
        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> PCI-DSS معتمد
        </span>
      </div>

      <div className="space-y-3">
        {/* Option 1: Credit / Debit Card */}
        <div
          onClick={() => onSelectMethod("card")}
          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
            selectedMethod === "card"
              ? "border-emerald-500 bg-emerald-50/20"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <p className="font-extrabold text-xs text-slate-900">
                  البطاقات البنكية / الائتمانية
                </p>
                <p className="text-[11px] text-slate-400">
                  فيزا، ماستركارد، أو بطاقات الائتمان المباشرة
                </p>
              </div>
            </div>

            <input
              type="radio"
              name="payment"
              checked={selectedMethod === "card"}
              onChange={() => onSelectMethod("card")}
              className="accent-emerald-600 w-4 h-4 cursor-pointer"
            />
          </div>
        </div>

        {/* Option 2: Cash on Delivery (COD) */}
        <div
          onClick={() => onSelectMethod("cash")}
          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
            selectedMethod === "cash"
              ? "border-emerald-500 bg-emerald-50/20"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                <Banknote className="w-4 h-4" />
              </div>
              <div>
                <p className="font-extrabold text-xs text-slate-900">
                  الدفع عند الاستلام
                </p>
                <p className="text-[11px] text-slate-400">
                  يمكنك الدفع نقداً أو عبر جهاز نقاط البيع المباشر عند وصول
                  مندوب الشحن
                </p>
              </div>
            </div>

            <input
              type="radio"
              name="payment"
              checked={selectedMethod === "cash"}
              onChange={() => onSelectMethod("cash")}
              className="accent-emerald-600 w-4 h-4 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChoosePaymentMethod;
