import { CreditCard, DollarSign } from "lucide-react";

const PaymentDistribution = ({ paymentData }) => {
  const cardPct = Number(paymentData?.card?.percentage ?? 0);
  const cashPct = Number(paymentData?.cash?.percentage ?? 0);

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="text-xs font-black text-slate-900">توزيع طرق الدفع</h3>
        <p className="text-[10px] text-slate-400 font-bold mt-0.5">
          مقارنة البطاقات والدفع النقدي
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5 text-slate-700">
              <CreditCard className="w-4 h-4 text-blue-600" /> بطاقة بنكية
              (Card)
            </span>
            <span className="font-black text-slate-900">{cardPct}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              style={{ width: `${cardPct}%` }}
              className="bg-blue-600 h-full transition-all duration-300"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5 text-slate-700">
              <DollarSign className="w-4 h-4 text-emerald-600" /> دفع نقدي
              (Cash)
            </span>
            <span className="font-black text-slate-900">{cashPct}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              style={{ width: `${cashPct}%` }}
              className="bg-emerald-600 h-full transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDistribution;
