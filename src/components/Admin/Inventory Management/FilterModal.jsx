import { X, Filter, RotateCcw, Check } from "lucide-react";

const FilterModal = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  onResetFilters,
  categories = [],
  subCategories = [],
  brands = [],
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-black text-slate-900">
              تصفية المنتجات والمخزون المتقدمة
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[75vh] overflow-y-auto">
          {/* البحث باسم المنتج */}
          <div className="md:col-span-2">
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              بحث باسم المنتج
            </label>
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onFilterChange("searchQuery", e.target.value)}
              placeholder="اكتب اسم المنتج أو الكود..."
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>

          {/* حالة المخزون */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              حالة المخزون
            </label>
            <select
              value={filters.stockStatus}
              onChange={(e) => onFilterChange("stockStatus", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
            >
              <option value="all">الكل</option>
              <option value="available">متوفر</option>
              <option value="low_stock">منخفض المخزون</option>
              <option value="out_of_stock">نفذ</option>
            </select>
          </div>

          {/* كمية المخزون */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              نطاق كمية المخزون
            </label>
            <select
              value={filters.quantityRange}
              onChange={(e) => onFilterChange("quantityRange", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
            >
              <option value="all">كل الكميات</option>
              <option value="1_5">من 1 إلى 5</option>
              <option value="6_20">من 6 إلى 20</option>
              <option value="21_50">من 21 إلى 50</option>
              <option value="custom">مخصص</option>
            </select>
          </div>

          {/* Custom Range Inputs if selected */}
          {filters.quantityRange === "custom" && (
            <div className="md:col-span-2 grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  الكمية من:
                </label>
                <input
                  type="number"
                  value={filters.minQty}
                  onChange={(e) => onFilterChange("minQty", e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  الكمية إلى:
                </label>
                <input
                  type="number"
                  value={filters.maxQty}
                  onChange={(e) => onFilterChange("maxQty", e.target.value)}
                  placeholder="1000"
                  className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* التصنيف الرئيسي */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              التصنيف الرئيسي
            </label>
            <select
              value={filters.mainCategory}
              onChange={(e) => onFilterChange("mainCategory", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
            >
              <option value="all">جميع التصنيفات الرئيسية</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* التصنيف الفرعي */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              التصنيف الفرعي
            </label>
            <select
              value={filters.subCategory}
              onChange={(e) => onFilterChange("subCategory", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
            >
              <option value="all">جميع التصنيفات الفرعية</option>
              {subCategories.map((sub) => (
                <option key={sub._id} value={sub.name}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>

          {/* البراند */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              البراند / الماركة
            </label>
            <select
              value={filters.brand}
              onChange={(e) => onFilterChange("brand", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
            >
              <option value="all">جميع الماركات</option>
              {brands.map((brand) => (
                <option key={brand._id} value={brand.name}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          {/* ترتيب حسب */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              ترتيب حسب
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => onFilterChange("sortBy", e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 transition-all"
            >
              <option value="qty_desc">الأعلى في الكمية</option>
              <option value="qty_asc">الأقل في الكمية</option>
              <option value="sales_desc">الأكثر مبيعاً</option>
              <option value="sales_asc">الأقل مبيعاً</option>
            </select>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between gap-3 p-4 border-t border-slate-100 bg-slate-50/50">
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-200 hover:bg-slate-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            إعادة ضبط
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-xs"
          >
            <Check className="w-4 h-4" />
            تطبيق الفلاتر
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
