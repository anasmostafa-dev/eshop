import { ArrowUpDown } from "lucide-react";

const ReviewSortBar = ({ filteredCount, totalCount, sortBy, setSortBy }) => {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
      <span className="text-xs font-bold text-slate-600">
        عرض <span className="text-slate-900">{filteredCount}</span> من أصل{" "}
        {totalCount} مراجعة
      </span>

      <div className="flex items-center gap-2">
        <ArrowUpDown className="w-4 h-4 text-slate-400" />
        <span className="text-xs font-bold text-slate-700">ترتيب حسب:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none cursor-pointer"
        >
          <option value="newest">الأحدث أولاً</option>
          <option value="oldest">الأقدم أولاً</option>
          <option value="highest">الأعلى تقييماً</option>
          <option value="lowest">الأقل تقييماً</option>
          <option value="most_helpful">الأكثر إفادة</option>
        </select>
      </div>
    </div>
  );
};

export default ReviewSortBar;