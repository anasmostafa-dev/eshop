import { useState } from "react";
import { Filter, RefreshCw } from "lucide-react";

const DEFAULT_FILTERS = {
  dateRange: "all",
  startDate: "",
  endDate: "",
  status: "all",
  paymentMethod: "all",
  category: "all",
  brand: "all",
  product: "",
  customer: "",
};

const SalesFilterHeader = ({ onFilterChange }) => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const handleChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    if (onFilterChange) onFilterChange(updated);
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-black text-slate-800">
          <Filter className="w-4 h-4 text-emerald-600" />
          <span>فلاتر تقرير المبيعات المتقدمة</span>
        </div>
        <button
          onClick={() => {
            setFilters(DEFAULT_FILTERS);
            onFilterChange?.(DEFAULT_FILTERS);
          }}
          className="flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-rose-600 transition-colors"
        >
          <RefreshCw className="w-3 h-3" /> إعادة ضبط
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-bold">
        {/* Date Range */}
        <div>
          <label className="block text-slate-500 mb-1">
            Nattag / الفترة الزمنية
          </label>
          <select
            value={filters.dateRange}
            onChange={(e) => handleChange("dateRange", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="all">كل الفترات</option>
            <option value="today">اليوم</option>
            <option value="thisWeek">الأسبوع الحالي</option>
            <option value="thisMonth">الشهر الحالي</option>
            <option value="custom">مخصص (Custom)</option>
          </select>
        </div>

        {/* Custom Date Picker (Conditional) */}
        {filters.dateRange === "custom" && (
          <>
            <div>
              <label className="block text-slate-500 mb-1">من تاريخ</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1">إلى تاريخ</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleChange("endDate", e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
              />
            </div>
          </>
        )}

        {/* Order Status */}
        <div>
          <label className="block text-slate-500 mb-1">
            حالة الطلب (Order Status)
          </label>
          <select
            value={filters.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="all">الكل</option>
            <option value="completed">Completed (مكتمـل)</option>
            <option value="cancelled">Cancelled (ملغـى)</option>
            <option value="refunded">Refunded (مسترجع)</option>
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-slate-500 mb-1">
            طريقة الدفع (Payment Method)
          </label>
          <select
            value={filters.paymentMethod}
            onChange={(e) => handleChange("paymentMethod", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="all">الكل</option>
            <option value="cash">Cash (دفع نقدي)</option>
            <option value="card">Card (بطاقة بنكية)</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-slate-500 mb-1">
            التصنيف (Category)
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="all">جميع التصنيفات</option>
            <option value="electronics">إلكترونيات</option>
            <option value="mobiles">موبايلات</option>
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="block text-slate-500 mb-1">البراند (Brand)</label>
          <select
            value={filters.brand}
            onChange={(e) => handleChange("brand", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="all">جميع الماركات</option>
            <option value="apple">Apple</option>
            <option value="samsung">Samsung</option>
          </select>
        </div>

        {/* Product Filter */}
        <div>
          <label className="block text-slate-500 mb-1">المنتج (Product)</label>
          <input
            type="text"
            placeholder="اسم أو كود المنتج..."
            value={filters.product}
            onChange={(e) => handleChange("product", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          />
        </div>

        {/* Customer Filter */}
        <div>
          <label className="block text-slate-500 mb-1">العميل (Customer)</label>
          <input
            type="text"
            placeholder="اسم العميل أو الهاتف..."
            value={filters.customer}
            onChange={(e) => handleChange("customer", e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};

export default SalesFilterHeader;
