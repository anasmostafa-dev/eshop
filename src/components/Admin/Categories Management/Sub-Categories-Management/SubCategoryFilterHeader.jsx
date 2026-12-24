import { Search, Plus, Download, Filter } from "lucide-react";

const SubCategoryFilterHeader = ({
  searchQuery,
  onSearchChange,
  selectedMainCategory,
  onMainCategoryChange,
  mainCategories = [],
  onOpenCreateModal,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 mb-4 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto flex-1">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="بحث في التصنيفات الفرعية..."
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        <div className="relative w-full sm:w-56">
          <Filter className="w-3.5 h-3.5 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <select
            value={selectedMainCategory}
            onChange={(e) => onMainCategoryChange(e.target.value)}
            className="w-full pr-9 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden focus:border-blue-500 focus:bg-white transition-all appearance-none cursor-pointer truncate"
          >
            <option value="all">كل التصنيفات الرئيسية</option>
            {mainCategories?.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-2.5 w-full md:w-auto justify-end shrink-0">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          تصدير
        </button>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          أضف تصنيف فرعي جديد
        </button>
      </div>
    </div>
  );
};

export default SubCategoryFilterHeader;
