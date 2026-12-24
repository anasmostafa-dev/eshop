import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Package, Boxes, AlertTriangle, Wallet } from "lucide-react";
import { getProductsStats } from "@/Redux/Actions/productAction";
import KpiCard from "../Dashboard/KpiCard";

const DEFAULT_STATS = {
  totalProducts: 0,
  availableUnits: 0,
  lowStockCount: 0,
  outOfStockCount: 0,
  inventoryValue: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");
const formatCurrency = (num = 0) => `${formatNumber(num)} ج.م`;

const ProductsKPIs = ({ refreshKey = 0 }) => {
  const dispatch = useDispatch();
  const { productStats, statsLoading } = useSelector(
    (state) => state.allProduct || {},
  );

  useEffect(() => {
    dispatch(getProductsStats());
  }, [dispatch, refreshKey]);

  const stats = { ...DEFAULT_STATS, ...(productStats || {}) };

  if (statsLoading && !productStats) {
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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard
        title="إجمالي المنتجات"
        value={formatNumber(stats.totalProducts)}
        subtext={`منتجات نفذت: ${formatNumber(stats.outOfStockCount)}`}
        icon={Package}
        accent="blue"
      />

      <KpiCard
        title="المتاحة بالمخزون"
        value={`${formatNumber(stats.availableUnits)} وحدة`}
        subtext="إجمالي الوحدات الجاهزة للبيع"
        icon={Boxes}
        accent="emerald"
      />

      <KpiCard
        title="مخزون منخفض"
        value={formatNumber(stats.lowStockCount)}
        subtext="كميتها من 1 إلى 5 وحدات"
        icon={AlertTriangle}
        accent="amber"
      />

      <KpiCard
        title="قيمة البضاعة"
        value={formatCurrency(stats.inventoryValue)}
        subtext="محسوبة بأفضل سعر ساري للمنتج"
        icon={Wallet}
        accent="violet"
      />
    </div>
  );
};

export default ProductsKPIs;
