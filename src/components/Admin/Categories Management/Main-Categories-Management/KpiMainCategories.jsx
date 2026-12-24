import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FolderTree } from "lucide-react";
import { getCategoriesStats } from "@/Redux/Actions/categoryAction";
import KpiCard from "../../Dashboard/KpiCard";

const DEFAULT_STATS = {
  totalCategories: 0,
  activeCategories: 0,
  inactiveOrEmpty: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const KpiMainCategories = () => {
  const dispatch = useDispatch();
  const { categoryStats, statsLoading } = useSelector(
    (state) => state.allCategory || {},
  );

  useEffect(() => {
    dispatch(getCategoriesStats());
  }, [dispatch]);

  const stats = { ...DEFAULT_STATS, ...(categoryStats || {}) };

  if (statsLoading && !categoryStats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {[1, 1].map((item) => (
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
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <KpiCard
        title="إجمالي التصنيفات"
        value={formatNumber(stats.totalCategories)}
        subtext={"منتجات نشطة موجودة ف المخزن"}
        icon={FolderTree}
        accent="blue"
      />
    </div>
  );
};

export default KpiMainCategories;
