import { Truck, ShieldCheck, RotateCcw, CreditCard } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "توصيل سريع",
    desc: "شحن لكافة المحافظات في قياسي",
  },
  {
    icon: CreditCard,
    title: "الدفع عند الاستلام",
    desc: "أو عبر البطاقات البنكية بأمان",
  },
  {
    icon: RotateCcw,
    title: "استرجاع مجاني",
    desc: "إمكانية الإرجاع خلال 14 يوماً",
  },
  {
    icon: ShieldCheck,
    title: "منتجات أصلية 100%",
    desc: "ضمان جودة على جميع المنتجات",
  },
];

export default function TrustFeaturesBar() {
  return (
    <section className="w-full my-10 py-6 px-4 bg-white border border-slate-200/80 rounded-2xl shadow-2xs font-sans select-none">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 text-right group"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-100 group-hover:bg-primary/10 group-hover:text-primary text-slate-700 flex items-center justify-center shrink-0 transition-colors">
                <IconComponent className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-tight">
                  {item.title}
                </h4>
                <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}