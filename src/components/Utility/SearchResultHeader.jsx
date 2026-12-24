import { ArrowUpDown, X } from "lucide-react";

export default function SearchResultHeader({
  totalResults,
  sortBy,
  setSortBy,
  activeFilters,
  onRemoveFilter,
}) {
  return (
    <div className="space-y-4 mb-6">
      {/* الصف العلوي: عدد النتائج + خيارات الترتيب */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
        <h1 className="text-sm sm:text-base font-black text-slate-800">
          أكثر من {totalResults.toLocaleString()} نتيجة
        </h1>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-bold text-slate-500">ترتيب حسب:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary cursor-pointer"
          >
            <option value="newest">وصل حديثاً</option>
            <option value="best-selling">الأكثر مبيعاً</option>
            <option value="price-low">السعر: من الأقل للأعلى</option>
            <option value="price-high">السعر: من الأعلى للأقل</option>
            <option value="rating">أعلى تقييم</option>
          </select>
        </div>
      </div>

      {/* الشريط الأفقي للشرائح الفلترة (Active Filter Chips) */}
      {activeFilters.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {activeFilters.map((filter) => (
            <div
              key={filter.id}
              className="flex items-center gap-1.5 bg-blue-50 text-primary border border-blue-200 text-xs font-bold px-3 py-1 rounded-full shrink-0"
            >
              <span>{filter.label}</span>
              <button
                onClick={() => onRemoveFilter(filter.id)}
                className="hover:bg-blue-100 rounded-full p-0.5 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
