import { Layers, Search } from "lucide-react";
import BrandCard from "./BrandCard";
import { useState } from "react";
import AppPagination from "../Utility/pagination";
import LoadingSpinner from "../Utility/LoadingSpinner";

const BrandContainer = ({ brand, loading, totalPages }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBrands = brand.data?.filter((brand) =>
    brand.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  if (loading) {
    return (
      <div>
        <LoadingSpinner />
      </div>
    );
  }
  return (
    <div className="w-full min-h-screen bg-slate-50 py-8 px-4 sm:px-8 font-sans select-none text-right">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. Header الصفحة + شريط البحث */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Layers className="w-6 h-6 text-primary" />
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                جميع براندات المتجر
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              تصفح كافة البراندات الرسمية للوصول لمنتجاتك بسهولة
            </p>
          </div>

          {/* حقل البحث الفوري */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="ابحث عن براند..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 bg-slate-100/80 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-primary focus:bg-white transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* 2. شبكة عرض البراندات المتجانسة */}
        {filteredBrands.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-col-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredBrands.map((brand) => (
              <BrandCard
                key={brand._id}
                name={brand.name}
                logo={brand.image}
                id={brand._id}
              />
            ))}
          </div>
        ) : (
          /* حالة عدم وجود نتائج للبحث */
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-sm font-bold text-slate-500">
              لا توجد براندات تطابق كلمة البحث "{searchQuery}"
            </p>
          </div>
        )}

        {totalPages > 1 ? <AppPagination totalPages={totalPages} /> : null}
      </div>
    </div>
  );
};

export default BrandContainer;
