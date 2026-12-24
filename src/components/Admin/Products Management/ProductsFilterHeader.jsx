import { Search, RotateCcw, PlusCircle } from "lucide-react";

const ProductsFilterHeader = ({
  filters,
  setFilters,
  onReset,
  onOpenAddModal,
  categories,
  brands,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs space-y-3">
      {/* Search Row */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="بحث بالعنوان، الـ Slug، أو وصف المنتج..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full pl-3 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
          />
        </div>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors self-end lg:self-center cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>إعادة ضبط الفلاتر</span>
        </button>
      </div>

      {/* Advanced Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-slate-100">
        {/* Category */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            التصنيف الرئيسي
          </label>
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="">جميع التصنيفات</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Brand */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            البراند (العلامة التجارية)
          </label>
          <select
            value={filters.brand}
            onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="">جميع البراندات</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Stock Status */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            حالة المخزون
          </label>
          <select
            value={filters.stockStatus}
            onChange={(e) =>
              setFilters({ ...filters, stockStatus: e.target.value })
            }
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="">الكل</option>
            <option value="inStock">متاح بالمخزون</option>
            <option value="lowStock">مخزون منخفض (≤ 5)</option>
            <option value="outOfStock">نفذت الكمية (0)</option>
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            ترتيب حسب
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-2 outline-none focus:border-emerald-500"
          >
            <option value="newest">الأحدث إضافة</option>
            <option value="priceAsc">السعر: من الأقل للأعلى</option>
            <option value="priceDesc">السعر: من الأعلى للأقل</option>
            <option value="mostSold">الأكثر مبيعاً</option>
            <option value="highestRated">الأعلى تقييماً</option>
          </select>
        </div>

        {/* Price Min/Max */}
        <div>
          <label className="text-[11px] font-bold text-slate-500 mb-1 block">
            نطاق السعر (EGP)
          </label>
          <div className="flex items-center gap-1">
            <input
              type="number"
              placeholder="من"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters({ ...filters, minPrice: e.target.value })
              }
              className="w-1/2 bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-2 py-2 outline-none focus:border-emerald-500"
            />
            <input
              type="number"
              placeholder="إلى"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
              className="w-1/2 bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-2 py-2 outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Dedicated Actions Bar (Add Product Button) */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400">
          استخدم الفلاتر أعلاه لتضييق نطاق البحث في الكتالوج
        </span>
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span>إضافة منتج جديد</span>
        </button>
      </div>
    </div>
  );
};

export default ProductsFilterHeader;
