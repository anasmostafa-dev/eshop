import { formatCurrency } from "@/components/Utils/productHelpers";
import { getTopCategories } from "@/Redux/Actions/dashboardAction";
import { Layers } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const RevenueByCategory = () => {
  const dispatch = useDispatch();
  const { topCategories = [], topCategoriesLoading } = useSelector(
    (state) => state.dashboard || {},
  );

  useEffect(() => {
    dispatch(getTopCategories(5));
  }, [dispatch]);

  const maxRevenue = Math.max(
    ...topCategories.map((item) => Number(item.revenue || 0)),
    1,
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-black text-slate-900">
              أعلى الفئات مبيعاً
            </h2>
            <p className="text-[11px] font-bold text-slate-400 mt-0.5">
              الأقسام الأعلى تحقيقاً للإيرادات والمبيعات
            </p>
          </div>
          <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <Layers className="w-4 h-4" />
          </span>
        </div>

        {topCategoriesLoading ? (
          <div className="space-y-3 animate-pulse">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-10 bg-slate-100 rounded-xl" />
            ))}
          </div>
        ) : topCategories.length > 0 ? (
          <div className="space-y-3.5">
            {topCategories.map((cat, idx) => {
              const rev = Number(cat.revenue || 0);
              const pct = Math.min(100, Math.round((rev / maxRevenue) * 100));

              return (
                <div key={cat._id || idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800 font-black truncate">
                      {idx + 1}. {cat.name}
                    </span>
                    <span className="text-emerald-700 font-black shrink-0">
                      {formatCurrency(rev)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden ml-3">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="shrink-0">
                      {Number(cat.soldUnits || 0).toLocaleString("ar-EG")} وحدة
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-10 text-center text-xs font-bold text-slate-400">
            لا توجد بيانات مبيعات للفئات بعد
          </div>
        )}
      </div>
    </div>
  );
};

export default RevenueByCategory;
