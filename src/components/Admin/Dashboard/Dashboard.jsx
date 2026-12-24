import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  DollarSign,
  ShoppingBag,
  Users,
  ShoppingCart,
  Package,
} from "lucide-react";
import KpiCard from "./KpiCard";
import RevenueByCategory from "./RevenueByCategory";
import SalesTable from "../Report Sales/SalesTable";
import TopProducts from "../Report Sales/SalesAnalyticsSection/TopProducts";
import SalesChart from "../Report Sales/SalesAnalyticsSection/SalesChart";
import { getDashboardOverview } from "@/Redux/Actions/dashboardAction";
import { getSalesReport } from "@/Redux/Actions/reportAction";
import { formatCurrency } from "@/components/Utils/productHelpers";

const formatNum = (n = 0) => Number(n || 0).toLocaleString("ar-EG");

const Dashboard = () => {
  const dispatch = useDispatch();

  const { overview, overviewLoading } = useSelector(
    (state) => state.dashboard || {},
  );
  const { salesReport, reportLoading } = useSelector(
    (state) => state.report || {},
  );

  useEffect(() => {
    dispatch(getDashboardOverview());
    if (!salesReport) {
      dispatch(getSalesReport());
    }
  }, [dispatch, salesReport]);

  const kpiCards = useMemo(() => {
    const data = overview || {};
    return [
      {
        title: "إجمالي المبيعات",
        value: formatCurrency(data.totalSales || 0),
        subtext: "إجمالي الإيرادات الفعلية",
        icon: DollarSign,
        accent: "emerald",
      },
      {
        title: "إجمالي الطلبات",
        value: `${formatNum(data.ordersCount || 0)} طلب`,
        subtext: "الطلبات المنفذة والمؤكدة",
        icon: ShoppingBag,
        accent: "blue",
      },
      {
        title: "عدد العملاء النشيطين",
        value: `${formatNum(data.activeCustomersCount || 0)} عميل`,
        subtext: "حسابات عملاء نشطة فقط",
        icon: Users,
        accent: "violet",
      },
      {
        title: "متوسط قيمة الطلب",
        value: formatCurrency(data.avgOrderValue || 0),
        subtext: "متوسط قيمة الفاتورة الواحدة",
        icon: ShoppingCart,
        accent: "amber",
      },
      {
        title: "المنتجات بالمخزن",
        value: `${formatNum(data.productsInStock || 0)} منتج`,
        subtext: `منخفض المخزون: ${formatNum(data.lowStockCount || 0)}`,
        icon: Package,
        accent: "rose",
      },
    ];
  }, [overview]);

  const isSalesInitialLoading = reportLoading && !salesReport;

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-xl font-black text-slate-900">
          لوحة التحكم الرئيسية
        </h1>
        <p className="text-xs text-slate-500 font-medium mt-1">
          ملخص فوري للمبيعات، الطلبات، العملاء النشطين، المخزون وأعلى الفئات
        </p>
      </div>

      {/* 1. الـ 5 KPIs */}
      {overviewLoading && !overview ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-32 bg-white border border-slate-200/80 rounded-2xl p-5 animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {kpiCards.map((kpi, idx) => (
            <KpiCard key={idx} {...kpi} />
          ))}
        </div>
      )}

      {/* 2. التشارت */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
        {isSalesInitialLoading ? (
          <div className="h-72 bg-slate-100 rounded-xl animate-pulse" />
        ) : (
          <SalesChart chartData={salesReport?.salesChart || []} />
        )}
      </div>

      {/* 3. المنتجات الأكثر مبيعاً + أعلى الفئات مبيعاً */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {isSalesInitialLoading ? (
            <div className="h-80 bg-white border border-slate-200/80 rounded-2xl p-5 animate-pulse" />
          ) : (
            <TopProducts products={salesReport?.topProducts || []} />
          )}
        </div>
        <div className="lg:col-span-1">
          <RevenueByCategory />
        </div>
      </div>

      {/* 4. جدول أحدث الطلبات */}
      {isSalesInitialLoading ? (
        <div className="h-64 bg-white border border-slate-200/80 rounded-2xl p-5 animate-pulse" />
      ) : (
        <SalesTable salesData={salesReport?.salesDetails || []} />
      )}
    </div>
  );
};

export default Dashboard;
