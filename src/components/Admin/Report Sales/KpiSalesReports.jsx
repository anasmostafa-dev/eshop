import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  PackageCheck,
} from "lucide-react";
import KpiCard from "../Dashboard/KpiCard";

const KpiSalesReports = ({ data }) => {
  const kpiList = [
    {
      id: "totalSales",
      title: "إجمالي المبيعات",
      value: `${Number(data?.totalSales ?? 0).toLocaleString("ar-EG")} ج.م`,
      subtext: "الطلبات الفعلية غير الملغاة",
      icon: DollarSign,
      accent: "rose",
    },
    {
      id: "totalOrders",
      title: "عدد الطلبات",
      value: `${Number(data?.ordersCount ?? 0).toLocaleString("ar-EG")} طلب`,
      subtext: "إجمالي الطلبات المسجلة",
      icon: ShoppingBag,
      accent: "amber",
    },
    {
      id: "avgOrderValue",
      title: "متوسط قيمة الطلب",
      value: `${Number(data?.avgOrderValue ?? 0).toLocaleString("ar-EG")} ج.م`,
      subtext: "متوسط المبيعات لكل طلب",
      icon: TrendingUp,
      accent: "violet",
    },
    {
      id: "totalItemsSold",
      title: "عدد المنتجات المباعة",
      value: `${Number(data?.soldUnits ?? 0).toLocaleString("ar-EG")} قطعة`,
      subtext: "إجمالي الوحدات المباعة",
      icon: PackageCheck,
      accent: "blue",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpiList.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
};

export default KpiSalesReports;
