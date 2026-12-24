import { Check, Clock, PackageCheck, Truck, XCircle } from "lucide-react";

const STEPS = [
  { key: "pending", label: "تم استلام الطلب", icon: Clock },
  { key: "processing", label: "قيد التجهيز", icon: PackageCheck },
  { key: "shipped", label: "تم الشحن", icon: Truck },
  { key: "delivered", label: "تم التوصيل", icon: Check },
];

const getStepStatusIndex = (status) => {
  switch (status) {
    case "pending":
      return 0;
    case "processing":
      return 1;
    case "shipped":
      return 2;
    case "delivered":
      return 3;
    default:
      return -1;
  }
};

const OrderTracker = ({ status }) => {
  if (status === "cancelled") {
    return (
      <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-center gap-2 text-rose-600 text-xs font-bold">
        <XCircle size={18} />
        <span>تم إلغاء هذا الطلب ولا يمكن تتبعه.</span>
      </div>
    );
  }

  const currentIndex = Math.max(0, getStepStatusIndex(status));

  return (
    <div className="p-5 bg-slate-50/70 border border-slate-100 rounded-2xl">
      <div className="relative flex items-center justify-between max-w-3xl mx-auto px-4">
        {/* شريط التقدم الخلفي */}
        <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2 h-1 bg-slate-200 z-0">
          <div
            className="h-full bg-emerald-500 transition-all duration-500"
            style={{
              width: `${(currentIndex / (STEPS.length - 1)) * 100}%`,
            }}
          />
        </div>

        {/* مراحل التتبع */}
        {STEPS.map((step, idx) => {
          const StepIcon = step.icon;
          const isCompleted = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div
              key={step.key}
              className="relative z-10 flex flex-col items-center"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
                    : "bg-white text-slate-400 border-2 border-slate-200"
                } ${isCurrent ? "ring-4 ring-emerald-100 scale-110" : ""}`}
              >
                <StepIcon size={16} />
              </div>
              <span
                className={`mt-2 text-[11px] font-extrabold ${
                  isCompleted ? "text-slate-800" : "text-slate-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTracker;
