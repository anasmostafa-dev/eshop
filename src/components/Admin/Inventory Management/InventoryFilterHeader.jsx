import { Search, SlidersHorizontal, ArrowUpDown, Filter } from "lucide-react";

const InventoryFilterHeader = ({
  filters,
  onFilterChange,
  onOpenFilterModal,
  categories = [],
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 mb-4 shadow-2xs">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* 1. Search input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onFilterChange("searchQuery", e.target.value)}
            placeholder="بحث باسم المنتج..."
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        {/* Top 4 Key Visible Filters + More Filters Button */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto flex-1 justify-start lg:justify-end">
          {/* 2. Stock Status */}
          <div className="relative min-w-[130px]">
            <Filter className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={filters.stockStatus}
              onChange={(e) => onFilterChange("stockStatus", e.target.value)}
              className="w-full pr-8 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none"
            >
              <option value="all">كل الحالات</option>
              <option value="available">متوفر</option>
              <option value="low_stock">منخفض المخزون</option>
              <option value="out_of_stock">نفذ</option>
            </select>
          </div>

          {/* 3. Main Category */}
          <div className="relative min-w-[150px]">
            <select
              value={filters.mainCategory}
              onChange={(e) => onFilterChange("mainCategory", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none"
            >
              <option value="all">كل التصنيفات الرئيسية</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Sort By */}
          <div className="relative min-w-[140px]">
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange("sortBy", e.target.value)}
              className="w-full pr-8 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none"
            >
              <option value="qty_desc">الأعلى في الكمية</option>
              <option value="qty_asc">الأقل في الكمية</option>
              <option value="sales_desc">الأكثر مبيعاً</option>
              <option value="sales_asc">الأقل مبيعاً</option>
            </select>
          </div>

          {/* 5. More Filters Modal Trigger Button */}
          <button
            type="button"
            onClick={onOpenFilterModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold transition-colors shrink-0 border border-slate-200/80"
          >
            <SlidersHorizontal className="w-4 h-4 text-slate-500" />
            المزيد من الفلاتر
          </button>
        </div>
      </div>
    </div>
  );
};

export default InventoryFilterHeader;
