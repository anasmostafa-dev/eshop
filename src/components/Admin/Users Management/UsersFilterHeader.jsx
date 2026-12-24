import { Search, UserPlus, Filter, RotateCcw } from 'lucide-react';

const UsersFilterHeader = ({ filters, setFilters, onOpenAddModal, onResetFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-6 space-y-4">
      {/* Header Top Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-500" />
          <h2 className="font-bold text-gray-800 text-lg">تصفية وإدارة المستخدمين</h2>
        </div>
        
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm transition-all shadow-sm shadow-blue-200"
        >
          <UserPlus size={18} />
          <span>إضافة مستخدم جديد</span>
        </button>
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Search */}
        <div className="relative lg:col-span-1">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="بحث بالاسم أو الايميل..."
            className="w-full pr-10 pl-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Role Filter */}
        <div>
          <select
            name="role"
            value={filters.role}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-700"
          >
            <option value="">جميع الصلاحيات</option>
            <option value="admin">مسؤول (Admin)</option>
            <option value="manager">مدير (Manager)</option>
            <option value="user">مستخدم (User)</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-700"
          >
            <option value="">جميع الحالات</option>
            <option value="active">نشط</option>
            <option value="banned">محظور</option>
          </select>
        </div>

        {/* Date From */}
        <div>
          <input
            type="date"
            name="dateFrom"
            value={filters.dateFrom}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-700"
            title="تاريخ الدخول من"
          />
        </div>

        {/* Date To */}
        <div className="flex gap-2">
          <input
            type="date"
            name="dateTo"
            value={filters.dateTo}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-700"
            title="تاريخ الدخول إلى"
          />
          <button
            onClick={onResetFilters}
            className="p-2 border border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-50 rounded-xl transition-all"
            title="إعادة ضبط"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UsersFilterHeader;