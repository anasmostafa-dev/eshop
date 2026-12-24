import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Package, AlertTriangle, PackageX, Boxes, Wallet } from "lucide-react";
import KpiCard from "../Dashboard/KpiCard";
import { formatCurrency } from "@/components/Utils/productHelpers";
import { getInventoryStats } from "@/Redux/Actions/productAction";

const DEFAULT_STATS = {
  totalProducts: 0,
  lowStockProducts: 0,
  outOfStockProducts: 0,
  availableUnits: 0,
  inventoryValue: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const KpiInventory = () => {
  const dispatch = useDispatch();
  const { inventoryStats, inventoryStatsLoading } = useSelector(
    (state) => state.allProduct || {},
  );

  useEffect(() => {
    dispatch(getInventoryStats());
  }, [dispatch]);

  const stats = { ...DEFAULT_STATS, ...(inventoryStats || {}) };

  if (inventoryStatsLoading && !inventoryStats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
        {[1, 2, 3, 4, 5].map((item) => (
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
      id: "totalProducts",
      title: "إجمالي المنتجات في المخزن",
      value: formatNumber(stats.totalProducts),
      subtext: "إجمالي الأصناف المسجلة",
      icon: Package,
      accent: "emerald",
    },
    {
      id: "lowStockProducts",
      title: "منتجات مخزونها منخفض",
      value: formatNumber(stats.lowStockProducts),
      subtext: "من 1 إلى 5 قطع بالمخزن",
      icon: AlertTriangle,
      accent: "blue",
    },
    {
      id: "outOfStockProducts",
      title: "منتجات نفذت",
      value: formatNumber(stats.outOfStockProducts),
      subtext: "كميتها 0 وتحتاج إعادة توريد",
      icon: PackageX,
     accent: "violet",
    },
    {
      id: "availableUnits",
      title: "إجمالي الوحدات المتاحة",
      value: formatNumber(stats.availableUnits),
      subtext: "إجمالي القطع المتاحة للبيع",
      icon: Boxes,
      accent: "amber",
    },
    {
      id: "inventoryValue",
      title: "قيمة المخزون الحالي",
      value: formatCurrency(stats.inventoryValue),
      subtext: "قيمة الكميات المتاحة في المخزن",
      icon: Wallet,
      accent: "rose",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
};

export default KpiInventory;