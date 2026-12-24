import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Award, CheckCircle2, AlertCircle } from "lucide-react";
import KpiCard from "../Dashboard/KpiCard";
import { getBrandsStats } from "@/Redux/Actions/brandAction";

const DEFAULT_STATS = {
  totalBrands: 0,
  usedBrands: 0,
  unusedBrands: 0,
  usageRate: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const KpiBrands = () => {
  const dispatch = useDispatch();
  const { brandStats, statsLoading } = useSelector(
    (state) => state.allBrand || {},
  );

  useEffect(() => {
    dispatch(getBrandsStats());
  }, [dispatch]);

  const stats = { ...DEFAULT_STATS, ...(brandStats || {}) };

  if (statsLoading && !brandStats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-32 bg-white border border-slate-200/80 rounded-2xl p-5 animate-pulse flex flex-col justify-between"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-slate-200 rounded" />
              <div className="h-10 w-10 bg-slate-200 rounded-2xl" />
            </div>
            <div className="h-6 w-28 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const kpis = [
    {
      id: "totalBrands",
      title: "إجمالي البراندات",
      value: formatNumber(stats.totalBrands),
      subtext: "جميع العلامات المسجلة",
      icon: Award,
      accent: "emerald",
    },
    {
      id: "usedBrands",
      title: "البراندات المستخدمة",
      value: formatNumber(stats.usedBrands),
      subtext: `نسبة الاستخدام: ${stats.usageRate}%`,
      icon: CheckCircle2,
      accent: "blue",
    },
    {
      id: "unusedBrands",
      title: "البراندات الغير مستخدمة",
      value: formatNumber(stats.unusedBrands),
      subtext: "بدون أي منتجات مرتبطة",
      icon: AlertCircle,
      accent: "violet",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
};

export default KpiBrands;
