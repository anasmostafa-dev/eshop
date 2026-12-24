import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Ticket, CheckCircle2, Clock } from "lucide-react";
import KpiCard from "../Dashboard/KpiCard";
import { getCouponsStats } from "@/Redux/Actions/couponAction";

const DEFAULT_STATS = {
  totalCoupons: 0,
  activeCoupons: 0,
  expiredCoupons: 0,
  activeRate: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const KpiCoupons = () => {
  const dispatch = useDispatch();
  const { couponStats, statsLoading } = useSelector(
    (state) => state.coupons || {},
  );

  useEffect(() => {
    dispatch(getCouponsStats());
  }, [dispatch]);

  const stats = { ...DEFAULT_STATS, ...(couponStats || {}) };

  if (statsLoading && !couponStats) {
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
      id: "totalCoupons",
      title: "إجمالي الكوبونات",
      value: formatNumber(stats.totalCoupons),
      subtext: "جميع الكوبونات المسجلة",
      icon: Ticket,
      accent: "emerald",
    },
    {
      id: "activeCoupons",
      title: "الكوبونات النشطة حالياً",
      value: formatNumber(stats.activeCoupons),
      subtext: `نسبة النشطة: ${formatNumber(stats.activeRate)}%`,
      icon: CheckCircle2,
      accent: "blue",
    },
    {
      id: "expiredCoupons",
      title: "الكوبونات المنتهية",
      value: formatNumber(stats.expiredCoupons),
      subtext: "انتهى تاريخ صلاحيتها",
      icon: Clock,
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

export default KpiCoupons;
