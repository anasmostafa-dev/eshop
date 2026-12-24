import { BarChart3 } from "lucide-react";

const SalesChart = ({ chartData = [] }) => {
  const maxSales = Math.max(
    1,
    ...chartData.map((item) => Number(item.sales || 0)),
  );

  return (
    <div className="w-full bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-xs font-black text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-600" /> الرسم البياني
          للمبيعات (Sales Chart)
        </h3>
      </div>

      {chartData.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-xs font-bold text-slate-400">
          لا توجد بيانات مبيعات لهذه الفترة
        </div>
      ) : (
        <div className="h-64 flex items-end justify-between gap-2 md:gap-3 pt-8 px-2 border-b border-slate-100">
          {chartData.map((item, i) => {
            const salesVal = Number(item.sales || 0);
            const heightPct = Math.max(
              6,
              Math.round((salesVal / maxSales) * 100),
            );
            const label = item.date ? item.date.slice(5) : `يوم ${i + 1}`;

            return (
              <div
                key={item.date || i}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
              >
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full max-w-16 mx-auto bg-emerald-500/80 group-hover:bg-emerald-600 rounded-t-lg transition-all relative"
                >
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-black bg-slate-800 text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    {salesVal.toLocaleString("ar-EG")} ج.م
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SalesChart;
