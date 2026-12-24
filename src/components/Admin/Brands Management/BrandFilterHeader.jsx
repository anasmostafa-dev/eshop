import { Search, Plus } from "lucide-react";

const BrandFilterHeader = ({
  searchQuery,
  onSearchChange,
  onOpenCreateModal,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 mb-4 shadow-2xs space-y-3">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="بحث باسم البراند..."
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto flex-1 justify-start lg:justify-end">
          {/* Add Brand Button */}
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            أضف براند جديد
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrandFilterHeader;
