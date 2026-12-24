/* eslint-disable no-unused-vars */
import { useState } from "react";
import {
  Star,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RotateCcw,
  Flame,
  Check,
  Share2,
  BadgeCheck,
  AlertTriangle,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";
import useWishlistHook from "../Custom-Hook/wishlist/useWishlistHook";
import useAddToCartHook from "../Custom-Hook/Cart/useAddToCartHook";

const COLOR_NAMES = {
  "#ffffff": "أبيض",
  "#ef4444": "أحمر",
  "#3b82f6": "أزرق",
  "#22c55e": "أخضر",
  "#eab308": "أصفر",
  "#f97316": "برتقالي",
  "#8b5cf6": "بنفسجي",
  "#ec4899": "وردي",
  "#92400e": "بني",
  "#6b7280": "رمادي",
  "#f5f5dc": "بيج",
  "#1e3a8a": "كحلي",
  "#7f1d1d": "نبيتي",
  "#556b2f": "زيتي",
  "#14b8a6": "تركواز",
  "#000000": "أسود",
};

// يدعم لو اللون string أو object {name, code}
const normalizeColor = (c) => {
  if (typeof c === "string") {
    return { code: c, name: COLOR_NAMES[c.toLowerCase()] || c };
  }
  return { code: c?.code, name: c?.name || c?.code };
};

// لون فاتح جداً؟ (عشان نظهر علامة الصح بلون غامق)
const isLightColor = (hex = "#000000") => {
  const h = hex.replace("#", "");
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 180;
};

// حالة المخزون
const getStockStatus = (qty) => {
  if (qty === undefined || qty === null) return null;
  if (qty <= 0)
    return {
      level: "out",
      text: "نفدت الكمية",
      cls: "bg-slate-100 text-slate-600 border-slate-200",
    };
  if (qty <= 4)
    return {
      level: "critical",
      text: `باقي ${qty} فقط! الكمية على وشك النفاد`,
      cls: "bg-red-50 text-red-700 border-red-200",
    };
  if (qty <= 9)
    return {
      level: "low",
      text: `باقي ${qty} قطع فقط - الكمية محدودة`,
      cls: "bg-amber-50 text-amber-700 border-amber-200",
    };
  return {
    level: "ok",
    text: "متوفر في المخزون",
    cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };
};

/* ---------- الكومبوننت ---------- */

const ProductInfo = ({ product }) => {
  const { handleAddToCart, justAdded } = useAddToCartHook();
  const [quantity, setQuantity] = useState(1);
  const colors = (product.colors || []).map(normalizeColor);

  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const { isWishlisted, handleToggleWishlist } = useWishlistHook(product?._id);

  const brandName =
    typeof product.brand === "object" ? product.brand?.name : product.brand;

  // السعر والخصم
  const hasDiscount =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const finalPrice = hasDiscount ? product.priceAfterDiscount : product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - finalPrice) / product.price) * 100)
    : 0;
  const savedAmount = hasDiscount ? product.price - finalPrice : 0;

  // المخزون
  const stock = getStockStatus(product.quantity);
  const outOfStock = stock?.level === "out";

  return (
    <div className="flex flex-col h-full justify-between gap-6 text-right">
      <div className="space-y-5">
        {/* الماركة والعنوان */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            {brandName && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors cursor-pointer">
                <BadgeCheck className="w-3.5 h-3.5" />
                {brandName}
              </span>
            )}

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleToggleWishlist(product?._id)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-bold transition-all cursor-pointer ${
                  isWishlisted
                    ? "bg-rose-50 text-rose-600 border-rose-200"
                    : "bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:text-rose-600"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? "fill-rose-600" : ""}`}
                />
              </button>
              <button
                onClick={() =>
                  navigator.share?.({
                    title: product.title,
                    url: window.location.href,
                  })
                }
                aria-label="مشاركة"
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 leading-snug">
            {product.title}
          </h1>

          {product.desc && (
            <p className="text-xs text-slate-500 line-clamp-2">
              {product.desc}
            </p>
          )}
        </div>

        {/* التقييم + المبيعات */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <div className="flex items-center gap-1 bg-emerald-600 text-white px-2 py-0.5 rounded-md">
            <span>{product.ratingsAvg}</span>
            <Star className="w-3 h-3 fill-white" />
          </div>

          <Link to="/all-reviews">
            <span className="text-blue-600 underline cursor-pointer">
              {product.ratingsQty} تقييم
            </span>
          </Link>

          {product.sold > 0 && (
            <span className="inline-flex items-center gap-1 text-orange-700 bg-orange-50 border border-orange-100 px-2.5 py-0.5 rounded-full">
              <Flame className="w-3.5 h-3.5" />
              تم بيع {product.sold}
            </span>
          )}
        </div>

        {/* السعر */}
        <div className="p-4 bg-linear-to-br from-slate-50 to-white rounded-2xl border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-slate-900">
                {finalPrice?.toLocaleString("ar-EG")}
              </span>
              <span className="text-sm font-bold text-slate-600">جنيه</span>
            </div>

            {hasDiscount > 0 && (
              <>
                <span className="text-base font-semibold text-slate-400 line-through decoration-red-500 decoration-2">
                  {product.price?.toLocaleString("ar-EG")}
                </span>
                <span className="bg-red-600 text-white text-xs font-black px-2.5 py-1 rounded-full">
                  خصم {discountPercent}%
                </span>
              </>
            )}
          </div>

          {hasDiscount > 0 && (
            <p className="text-xs font-bold text-emerald-700">
              وفّرت {savedAmount.toLocaleString("ar-EG")} جنيه 🎉
            </p>
          )}

          {/* المخزون */}
          {stock && (
            <div
              className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg border ${stock.cls}`}
            >
              {stock.level === "critical" || stock.level === "low" ? (
                <AlertTriangle
                  className={`w-4 h-4 shrink-0 ${
                    stock.level === "critical" ? "animate-pulse" : ""
                  }`}
                />
              ) : (
                <Package className="w-4 h-4 shrink-0" />
              )}
              <span>{stock.text}</span>
            </div>
          )}
        </div>

        {/* الألوان */}
        {colors.length > 0 && (
          <div>
            <label className="text-sm font-bold text-slate-800 block mb-3">
              اللون:{" "}
              <span className="text-slate-500 font-medium">
                {selectedColor?.name}
              </span>
            </label>
            <div className="flex flex-wrap gap-3">
              {colors.map((c, i) => {
                const active = selectedColor?.code === c.code;
                return (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(c)}
                    title={c.name}
                    aria-label={c.name}
                    className={`relative w-11 h-11 rounded-full border-2 p-1 transition-all cursor-pointer ${
                      active
                        ? "border-blue-600 ring-4 ring-blue-100 scale-105"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <span
                      className="flex items-center justify-center w-full h-full rounded-full border border-black/10"
                      style={{ backgroundColor: c.code }}
                    >
                      {active && (
                        <Check
                          className={`w-4 h-4 ${
                            isLightColor(c.code)
                              ? "text-slate-800"
                              : "text-white"
                          }`}
                          strokeWidth={3}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* زر الإضافة والمزايا */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <button
          type="button"
          disabled={outOfStock}
          onClick={() =>
            handleAddToCart({
              product,
              selectedColor: selectedColor?.code || "",
              quantity,
            })
          }
          className={`w-full active:scale-[0.99] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
            justAdded
              ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
              : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/20"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-5 h-5 stroke-[2.5]" />
              <span>تمت الإضافة إلى العربة</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-5 h-5" />
              <span>{outOfStock ? "غير متوفر حالياً" : "أضف إلى العربة"}</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2.5">
            <Truck className="w-4 h-4 text-blue-500 shrink-0" />
            <span>توصيل مجاني للطلبات الكبيرة</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
            <span>ضمان عام كامل من الوكيل</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg p-2.5">
            <RotateCcw className="w-4 h-4 text-blue-500 shrink-0" />
            <span>إرجاع مجاني ومريح</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
