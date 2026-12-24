import { Search, Filter, RotateCcw } from "lucide-react";

const AuditFilters = ({ filters, setFilters, onReset }) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col md:flex-row gap-3 justify-between items-center">
      {/* البحث */}
      <div className="relative w-full md:w-80">
        <input
          type="text"
          placeholder="ابحث بالاسم، الإجراء، أو IP..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="w-full pl-4 pr-10 py-2.5 bg-gray-50/80 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-blue-500 transition-all"
        />
        <Search className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
      </div>

      {/* الفلاتر والزر */}
      <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 whitespace-nowrap pl-2">
          <Filter className="w-4 h-4" />
          <span>تصفية:</span>
        </div>

        {/* تصنيف الإجراء */}
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
        >
          <option value="ALL">جميع التصنيفات</option>
          <option value="USERS">المستخدمين</option>
          <option value="AUTH">الأمان والدخول</option>
          <option value="SYSTEM">النظام</option>
        </select>

        {/* حالة الإجراء */}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
        >
          <option value="ALL">جميع الحالات</option>
          <option value="success">ناجح</option>
          <option value="warning">تنبيه</option>
          <option value="failed">فاشل</option>
        </select>

        {/* إعادة ضبط */}
        <button
          onClick={onReset}
          className="p-2.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-all"
          title="إعادة ضبط الفلاتر"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AuditFilters;
