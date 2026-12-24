import { ChevronLeft, ChevronRight } from "lucide-react";
import CategoryCard from "../Category/CategoryCard";
import LoadingSpinner from "../Utility/LoadingSpinner";
import HomeCategoryHook from "../Custom-Hook/Category/HomeCategoryHook";

const HomeCategory = () => {
  const [category, loading, handleScroll, scrollRef] = HomeCategoryHook();

  return (
    <div className="w-full font-sans select-none pt-2">
      <div className="flex items-center justify-between gap-2">
        {/* سهم التمرير لليمين */}
        <button
          onClick={() => handleScroll("right")}
          className="hidden sm:flex items-center justify-center text-slate-500 hover:text-slate-900 shrink-0 p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          aria-label="تمرير لليمين"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* حاوي الكروت */}

        <div
          ref={scrollRef}
          className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar py-2 flex-1 scroll-smooth"
        >
          {loading === false ? (
            category?.data?.length > 0 ? (
              category.data?.map((cat) => (
                <div
                  key={cat._id}
                  /* تقسيم العرض ليظهر بالضبط: 2 موبايل - 3 شاشات صغيرة - 4 متوسطة - 6 شاشات كبيرة */
                  className="shrink-0 w-[calc((100%-16px)/3)] sm:w-[calc((100%-32px)/4)] md:w-[calc((100%-48px)/5)] lg:w-[calc((100%-80px)/9)] flex justify-center"
                >
                  <CategoryCard img={cat.image} title={cat.name} id={cat._id} />
                </div>
              ))
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <p className="text-sm font-bold text-slate-500">
                  لا توجد أقسام
                </p>
              </div>
            )
          ) : (
            <LoadingSpinner />
          )}
        </div>

        {/* سهم التمرير لليسار */}
        <button
          onClick={() => handleScroll("left")}
          className="hidden sm:flex items-center justify-center text-slate-500 hover:text-slate-900 shrink-0 p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          aria-label="تمرير لليسار"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default HomeCategory;
