import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";
import SubTitle from "../Utility/SubTitle";
import LoadingSpinner from "../Utility/LoadingSpinner";

export default function CardProductContainer({
  title,
  btnTitle,
  path,
  products,
  loading = false,
}) {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -550 : 550;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };
  const productList = Array.isArray(products)
    ? products
    : Array.isArray(products?.data)
      ? products.data
      : [];

  return (
    <section className="w-full py-1 font-sans select-none">
      {/* العنوان الرئيسي */}
      <SubTitle title={title} btnTitle={btnTitle} path={path} />

      <div className="relative group">
        {/* سهم اليمين */}
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-md border border-slate-200 text-slate-800 hover:bg-slate-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:flex"
          aria-label="التالي"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* قائمة المنتجات */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-3 overflow-x-auto no-scrollbar scroll-smooth py-2 px-1 min-w-0"
        >
          {loading ? (
            <div className="flex min-h-40 w-full items-center justify-center">
              <LoadingSpinner />
            </div>
          ) : (
            productList?.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>

        {/* سهم اليسار */}
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-md border border-slate-200 text-slate-800 hover:bg-slate-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:flex"
          aria-label="السابق"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
