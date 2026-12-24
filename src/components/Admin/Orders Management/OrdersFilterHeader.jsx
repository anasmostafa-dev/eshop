import { Search, RotateCcw } from "lucide-react";

const OrdersFilterHeader = ({ filters, setFilters, onReset }) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs space-y-3">
      {/* Search & Main Row */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="بحث برقم الطلب، اسم العميل، أو الهاتف..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-3 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
          />
        </div>

        {/* Quick Reset */}
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors self-end lg:self-center cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>إعادة ضبط الفلاتر</span>
        </button>
      </div>

      {/* Advanced Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-slate-100">
        {/* Status Filter */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            حالة الطلب
          </label>
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="">جميع الحالات</option>
            <option value="pending">قيد الانتظار (Pending)</option>
            <option value="processing">قيد التجهيز (Processing)</option>
            <option value="shipped">تم الشحن (Shipped)</option>
            <option value="delivered">تم التسليم (Delivered)</option>
            <option value="cancelled">ملغي (Cancelled)</option>
          </select>
        </div>

        {/* Date From */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            من تاريخ
          </label>
          <div className="relative">
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) =>
                setFilters({ ...filters, dateFrom: e.target.value })
              }
              className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Date To */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            إلى تاريخ
          </label>
          <div className="relative">
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) =>
                setFilters({ ...filters, dateTo: e.target.value })
              }
              className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Price Min */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            أقل مبلغ (EGP)
          </label>
          <input
            type="number"
            placeholder="0"
            value={filters.minPrice}
            onChange={(e) =>
              setFilters({ ...filters, minPrice: e.target.value })
            }
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          />
        </div>

        {/* Price Max */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            أعلى مبلغ (EGP)
          </label>
          <input
            type="number"
            placeholder="50000"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters({ ...filters, maxPrice: e.target.value })
            }
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};

export default OrdersFilterHeader;
