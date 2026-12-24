import { Check, MapPin, CreditCard, ClipboardCheck } from "lucide-react";

const CheckoutHeader = ({ currentStep }) => {
  const steps = [
    {
      id: 1,
      title: "عنوان الشحن",
      subtitle: "تم التحديد",
      icon: MapPin,
    },
    {
      id: 2,
      title: "طريقة الدفع",
      subtitle: "قيد الإجراء",
      icon: CreditCard,
    },
    {
      id: 3,
      title: "مراجعة الطلب",
      subtitle: "الخطوة النهائية",
      icon: ClipboardCheck,
    },
  ];

  return (
    <div className="bg-white border-b border-slate-200 py-4 px-4 sm:px-8 mb-6 shadow-xs">
      <div className="max-w-4xl mx-auto flex items-center justify-between relative">
        {/* Step Connecting Line */}
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-0.5 bg-slate-200 -z-0" />

        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <div
              key={step.id}
              className="flex items-center gap-3 bg-white px-3 py-1 rounded-full z-10"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  isCompleted
                    ? "bg-emerald-600 text-white shadow-sm"
                    : isCurrent
                    ? "bg-slate-900 text-white ring-4 ring-slate-100"
                    : "bg-slate-100 text-slate-400 border border-slate-200"
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : step.id}
              </div>

              <div className="hidden sm:block text-right">
                <p
                  className={`text-xs font-extrabold ${
                    isCurrent || isCompleted ? "text-slate-900" : "text-slate-400"
                  }`}
                >
                  {step.title}
                </p>
                <p
                  className={`text-[10px] font-bold ${
                    isCompleted
                      ? "text-emerald-600"
                      : isCurrent
                      ? "text-slate-800"
                      : "text-slate-400"
                  }`}
                >
                  {isCompleted ? "تم التحديد" : isCurrent ? "قيد الإجراء" : step.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutHeader;