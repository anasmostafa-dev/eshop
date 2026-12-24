import { Search, Layers } from "lucide-react";
import CategoryCard from "./CategoryCard";
import AppPagination from "../Utility/pagination";
import LoadingSpinner from "../Utility/LoadingSpinner";
import CategoryContainerHook from "../Custom-Hook/Category/CategoryContainerHook";

export default function CategoryContainer({ data, loading, totalPages }) {
  const [searchTerm, setSearchTerm] = CategoryContainerHook();

  return (
    <>
      <div className="w-full bg-slate-50 py-8 px-4 sm:px-8 font-sans select-none text-right">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Layers className="w-6 h-6 text-primary" />
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  جميع أقسام المتجر
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                تصفح كافة التصنيفات والأقسام للوصول لمنتجاتك بسهولة
              </p>
            </div>

            {/* حقل البحث الفوري */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث عن قسم..."
                className="w-full pl-4 pr-10 py-2.5 bg-slate-100/80 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-primary focus:bg-white transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {!loading ? (
            data?.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 place-items-center">
                {data.map((cat) => (
                  <CategoryCard
                    key={cat._id}
                    img={cat.image}
                    title={cat.name}
                    id={cat._id}
                  />
                ))}
              </div>
            ) : (
              /* حالة عدم وجود نتائج للبحث */
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <p className="text-sm font-bold text-slate-500">
                  لا توجد أقسام
                </p>
              </div>
            )
          ) : (
            <LoadingSpinner />
          )}

          {totalPages > 1 ? <AppPagination totalPages={totalPages} /> : null}
        </div>
      </div>
    </>
  );
}
