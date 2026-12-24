import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FolderTree, Layers, Package, TrendingUp } from "lucide-react";
import KpiCard from "../../Dashboard/KpiCard";
import { getSubCategoriesStats } from "@/Redux/Actions/subCategoryAction";

const DEFAULT_STATS = {
  totalSubCategories: 0,
  mainCategoriesCount: 0,
  linkedProducts: 0,
  avgProductsPerSub: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const KpiSubCategories = () => {
  const dispatch = useDispatch();
  const { subCategoryStats, statsLoading } = useSelector(
    (state) => state.subCategory || {},
  );

  useEffect(() => {
    dispatch(getSubCategoriesStats());
  }, [dispatch]);

  const stats = { ...DEFAULT_STATS, ...(subCategoryStats || {}) };

  if (statsLoading && !subCategoryStats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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

  const kpis = [
    {
      id: "totalSubCategories",
      title: "إجمالي التصنيفات الفرعية",
      value: formatNumber(stats.totalSubCategories),
      subtext: "موزعة على الأقسام الرئيسية",
      icon: FolderTree,
      accent: "emerald",
    },
    {
      id: "mainCategoriesCount",
      title: "التصنيفات الرئيسية المرتبطة",
      value: formatNumber(stats.mainCategoriesCount),
      subtext: "أقسام رئيسية لها تصنيفات فرعية",
      icon: Layers,
      accent: "blue",
    },
    {
      id: "linkedProducts",
      title: "إجمالي المنتجات المرتبطة",
      value: formatNumber(stats.linkedProducts),
      subtext: "منتجات مسندة لتصنيفات فرعية",
      icon: Package,
      accent: "violet",
    },
    {
      id: "avgProductsPerSub",
      title: "متوسط المنتجات لكل تصنيف",
      value: formatNumber(stats.avgProductsPerSub),
      subtext: "معدل التوزيع الحالي",
      icon: TrendingUp,
      accent: "amber",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} {...kpi} />
      ))}
    </div>
  );
};

export default KpiSubCategories;
