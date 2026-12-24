import { Trophy } from "lucide-react";
import { useState } from "react";

const TopProducts = ({ products = [] }) => {
  const [limit, setLimit] = useState(5);

  const visibleProducts = products.slice(0, limit);

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-xs font-black text-slate-900 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" /> الأكثر مبيعاً
        </h3>
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg text-[10px] font-black">
          <button
            type="button"
            onClick={() => setLimit(5)}
            className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
              limit === 5
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-500"
            }`}
          >
            Top 5
          </button>
          <button
            type="button"
            onClick={() => setLimit(10)}
            className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
              limit === 10
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-500"
            }`}
          >
            Top 10
          </button>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="py-10 text-center text-xs font-bold text-slate-400">
          لا توجد منتجات مباعة في هذه الفترة
        </div>
      ) : (
        <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
          {visibleProducts.map((prod, idx) => (
            <div
              key={prod._id || idx}
              className="flex items-center justify-between p-2 bg-slate-50 rounded-xl text-xs font-bold"
            >
              <div className="flex items-center gap-2">
                <span className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/70 overflow-hidden flex items-center justify-center shrink-0">
                  {prod.imageCover ? (
                    <img
                      src={prod.imageCover}
                      alt={prod.title || "صورة المنتج"}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-[10px] font-black text-slate-400">
                      لا توجد صورة
                    </span>
                  )}
                </span>
                <div>
                  <p className="text-slate-800 font-black text-[11px] line-clamp-1">
                    {prod.title}
                  </p>
                  <p className="text-[9px] text-slate-400">
                    {prod.categoryName || "عام"}
                  </p>
                </div>
              </div>
              <div className="text-left shrink-0">
                <p className="text-slate-900 font-black text-[11px]">
                  {Number(prod.revenue || 0).toLocaleString("ar-EG")} ج.م
                </p>
                <p className="text-[9px] text-slate-500">
                  {Number(prod.soldQuantity || 0).toLocaleString("ar-EG")} كمية
                  مباعة
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopProducts;
