import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import GetAllCategoriesHook from "../Custom-Hook/Category/GetAllCategoriesHook";
import LoadingSpinner from "./LoadingSpinner";

export default function CategoryBar() {
  const scrollRef = useRef(null);

  // دالة تحريك شريط الأقسام عند الضغط على الأسهم
  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -250 : 250;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const [category, loading] = GetAllCategoriesHook();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-4">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="relative bg-white font-sans z-40 select-none shadow-xs">
      {/* 1. الشريط الأفقية للأقسام الرئيسية */}
      <div className="px-4 flex items-center justify-between text-xs font-bold text-slate-800 gap-2">
        {/* سهم التمرير لليمين */}
        <button
          onClick={() => handleScroll("right")}
          className="hidden md:flex items-center text-slate-500 hover:text-slate-900 shrink-0 p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          aria-label="تمرير لليمين"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* حاوي الأقسام */}
        <div
          ref={scrollRef}
          className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2.5 flex-1 scroll-smooth"
        >
          <Link
            to="/all-category"
            className="flex items-center gap-1.5 shrink-0 px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary font-bold text-xs rounded-lg transition-colors border border-primary/20"
          >
            <LayoutGrid className="w-4 h-4" />
            <span>جميع الأقسام</span>
          </Link>

          <div className="h-4 w-px bg-slate-200 shrink-0" />
          {category?.data?.map((cat) => (
            <div
              key={cat._id}
              className={
                "cursor-pointer whitespace-nowrap py-0.5 border-b-2 transition-all border-primary text-primary border-transparent hover:border-primary hover:text-primary"
              }
            >
              <Link to={`/products?category=${cat._id}`}>{cat.name}</Link>
            </div>
          ))}
        </div>

        {/* سهم التمرير لليسار */}
        <button
          onClick={() => handleScroll("left")}
          className="hidden md:flex items-center text-slate-500 hover:text-slate-900 shrink-0 p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          aria-label="تمرير لليسار"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
