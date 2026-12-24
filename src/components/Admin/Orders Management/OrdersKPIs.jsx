import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShoppingBag,
  CircleDollarSign,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { getOrdersStats } from "@/Redux/Actions/orderAction";
import KpiCard from "../Dashboard/KpiCard";

const DEFAULT_STATS = {
  totalOrders: 0,
  activeRevenue: 0,
  paidRevenue: 0,
  paidOrdersCount: 0,
  avgOrderValue: 0,
  byStatus: {
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0,
  },
};

const formatCurrency = (amount = 0) =>
  `${Number(amount || 0).toLocaleString("ar-EG")} ج.م`;

const OrdersKPIs = ({ refreshKey = 0 }) => {
  const dispatch = useDispatch();

  const { orderStats, statsLoading } = useSelector(
    (state) => state.order || {},
  );

  useEffect(() => {
    dispatch(getOrdersStats());
  }, [dispatch, refreshKey]);

  const stats = {
    ...DEFAULT_STATS,
    ...(orderStats || {}),
    byStatus: {
      ...DEFAULT_STATS.byStatus,
      ...(orderStats?.byStatus || {}),
    },
  };

  if (statsLoading && !orderStats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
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

  const deliveredCount = stats.byStatus?.delivered || 0;
  const activeOrdersCount = Math.max(
    0,
    (stats.totalOrders || 0) - (stats.byStatus?.cancelled || 0),
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard
        title="إجمالي الطلبات"
        value={Number(stats.totalOrders || 0).toLocaleString("ar-EG")}
        subtext={`تم التسليم: ${deliveredCount} | ملغي: ${stats.byStatus?.cancelled || 0}`}
        icon={ShoppingBag}
        accent="blue"
      />

      <KpiCard
        title="إجمالي قيمة الطلبات النشطة"
        value={formatCurrency(stats.activeRevenue)}
        subtext={`من ${activeOrdersCount} طلب غير ملغي`}
        icon={CircleDollarSign}
        accent="emerald"
      />

      <KpiCard
        title="الإيرادات المحصلة (المدفوعة)"
        value={formatCurrency(stats.paidRevenue)}
        subtext={`${stats.paidOrdersCount || 0} طلب مدفوع بالكامل`}
        icon={CheckCircle2}
        accent="violet"
      />

      <KpiCard
        title="متوسط قيمة الطلب (AOV)"
        value={formatCurrency(stats.avgOrderValue)}
        subtext={`قيد التجهيز والشحن: ${(stats.byStatus?.processing || 0) + (stats.byStatus?.shipped || 0)}`}
        icon={TrendingUp}
        accent="amber"
      />
    </div>
  );
};

export default OrdersKPIs;