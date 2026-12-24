import { Search, Plus, Filter, Calendar, ArrowUpDown } from "lucide-react";

const CouponFilterHeader = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  minDiscount,
  onMinDiscountChange,
  maxDiscount,
  onMaxDiscountChange,
  createdDate,
  onCreatedDateChange,
  expireDate,
  onExpireDateChange,
  onOpenCreateModal,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 mb-4 shadow-2xs space-y-3">
      {/* Top Controls Row */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="بحث بكود الكوبون..."
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        {/* Dynamic Filters */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto flex-1 justify-start lg:justify-end">
          {/* Status Filter */}
          <div className="relative min-w-[120px]">
            <Filter className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full pr-8 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none"
            >
              <option value="all">كل الحالات</option>
              <option value="active">نشط</option>
              <option value="expired">منتهي</option>
            </select>
          </div>

          {/* Sort By Filter */}
          <div className="relative min-w-[140px]">
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full pr-8 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none"
            >
              <option value="discount_desc">الأعلى في الخصم</option>
              <option value="discount_asc">الأقل في الخصم</option>
              <option value="newest">تاريخ الإنشاء (الأحدث)</option>
              <option value="oldest">تاريخ الإنشاء (الأقدم)</option>
            </select>
          </div>

          {/* Add Button */}
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition-colors shrink-0"
          >
            <Plus className="w-4 h-4" />
            أضف كوبون جديد
          </button>
        </div>
      </div>

      {/* Advanced Filters Row (Discount Range & Specific Dates) */}
      <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 text-xs font-bold text-slate-600">
        {/* Discount Range */}
        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1.5">
          <span className="text-slate-400">الخصم (%):</span>
          <input
            type="number"
            placeholder="من"
            value={minDiscount}
            onChange={(e) => onMinDiscountChange(e.target.value)}
            className="w-12 bg-white border border-slate-200 rounded-lg text-center py-0.5 font-mono text-slate-800 focus:outline-none focus:border-blue-500"
          />
          <span className="text-slate-300">-</span>
          <input
            type="number"
            placeholder="إلى"
            value={maxDiscount}
            onChange={(e) => onMaxDiscountChange(e.target.value)}
            className="w-12 bg-white border border-slate-200 rounded-lg text-center py-0.5 font-mono text-slate-800 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Creation Date */}
        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-400">تاريخ الإنشاء:</span>
          <input
            type="date"
            value={createdDate}
            onChange={(e) => onCreatedDateChange(e.target.value)}
            className="bg-transparent border-none text-slate-800 focus:outline-none text-xs"
          />
        </div>

        {/* Expiration Date */}
        <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-400">تاريخ الإنتهاء:</span>
          <input
            type="date"
            value={expireDate}
            onChange={(e) => onExpireDateChange(e.target.value)}
            className="bg-transparent border-none text-slate-800 focus:outline-none text-xs"
          />
        </div>
      </div>
    </div>
  );
};

export default CouponFilterHeader;
