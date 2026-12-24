import { ChevronLeft, ChevronRight } from "lucide-react";
import BrandCard from "./BrandCard";
import SubTitle from "../Utility/SubTitle";
import FeaturedBrandsHook from "../Custom-Hook/Brand/FeaturedBrandsHook";
import LoadingSpinner from "../Utility/LoadingSpinner";

export default function FeaturedBrands() {
  const [brand, loading, handleScroll, scrollRef] = FeaturedBrandsHook();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner />
      </div>
    );
  }
  return (
    <section className="w-full my-8 font-sans select-none">
      {/* عنوان السيكشن */}
      <div>
        <SubTitle
          title="استور البرندات الرسمية"
          btnTitle="شوف كله"
          path="/all-brands"
        />
      </div>

      {/* حاوي شبكة الكروت مع الأسهم الجانبية */}
      <div className="relative group">
        {/* سهم التمرير لليمين */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-lg border border-slate-200 text-slate-800 hover:bg-slate-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:flex"
          aria-label="التالي"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* شبكة 3 صفوف قابلة للتمرير الأفقي */}
        <div
          ref={scrollRef}
          className="grid grid-rows-3 grid-flow-col auto-cols-[calc(100%/1.2)] sm:auto-cols-[calc(100%/2.5)] md:auto-cols-[calc(100%/3.5)] lg:auto-cols-[calc(100%/4)] gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1 px-1 min-w-0"
        >
          {brand?.data?.map((oneBrand) => (
            <BrandCard
              key={oneBrand._id}
              name={oneBrand.name}
              logo={oneBrand.image}
              id={oneBrand._id}
            />
          ))}
        </div>

        {/* سهم التمرير لليسار */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-lg border border-slate-200 text-slate-800 hover:bg-slate-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:flex"
          aria-label="السابق"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
