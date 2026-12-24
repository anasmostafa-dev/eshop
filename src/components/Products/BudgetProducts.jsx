import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";
import ProductCard from "./ProductCard";
import SubTitle from "../Utility/SubTitle";
import { useDispatch, useSelector } from "react-redux";
import { getLessThan200Products } from "@/Redux/Actions/productAction";

export default function BudgetProducts() {
  const dispath = useDispatch();
  const scrollRef = useRef(null);

  const products = useSelector((state) => state.allProduct?.lessThan200);
  useEffect(() => {
    dispath(getLessThan200Products());
  }, [dispath]);
  
  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full my-8 py-5 px-4 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent rounded-2xl border border-amber-200/60 font-sans select-none">
      {/* هيدر السيكشن مع باج الخصم */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-xs">
            <Tag className="w-4 h-4" />
          </div>
          <div>
            <SubTitle title="صفقات أقل من 200 جنيه" />
            <p className="text-xs font-bold text-amber-700">
              وفر أكثر مع الصفقات اليومية
            </p>
          </div>
        </div>
      </div>

      {/* سلايدر المنتجات */}
      <div className="relative group">
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-md border border-slate-200 text-slate-800 hover:bg-slate-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:flex"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-3 overflow-x-auto no-scrollbar scroll-smooth py-2 min-w-0"
        >
          {products?.data?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <button
          onClick={() => handleScroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-md border border-slate-200 text-slate-800 hover:bg-slate-50 transition-all cursor-pointer opacity-0 group-hover:opacity-100 hidden sm:flex"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
