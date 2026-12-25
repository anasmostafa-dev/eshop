import { Check, Heart, Plus, Star } from "lucide-react";
import { Link } from "react-router-dom";
import useWishlistHook from "../Custom-Hook/wishlist/useWishlistHook";
import useAddToCartHook from "../Custom-Hook/Cart/useAddToCartHook";

const ProductCard = ({ product }) => {
  const productId = product?._id;
  const { isWishlisted, handleToggleWishlist } = useWishlistHook(productId);
  const { handleAddToCart, justAdded } = useAddToCartHook();
  if (!product) return null;

  const price = Number(product.price) || 0;

  const hasDiscount =
    typeof product.priceAfterDiscount === "number" &&
    product.priceAfterDiscount > 0 &&
    product.priceAfterDiscount < price;

  const finalPrice = hasDiscount ? product.priceAfterDiscount : price;

  const discountPercent = hasDiscount
    ? Math.round(((price - product.priceAfterDiscount) / price) * 100)
    : 0;

  const isOutOfStock =
    typeof product.quantity === "number" && product.quantity <= 0;

  const isLowStock =
    !isOutOfStock &&
    typeof product.quantity === "number" &&
    product.quantity <= 5;

  const colors = Array.isArray(product.colors) ? product.colors : [];
  const ratingValue = Number(product.ratingsAvg || 0);
  const ratingsCount = Number(product.ratingsQty || 0);

  return (
    <div className="relative flex flex-col justify-between bg-white border border-slate-200/80 rounded-md p-2.5 text-right hover:border-slate-300 hover:shadow-lg transition-all duration-200 group shrink-0 w-36 sm:w-58 select-none">
      {/* 1. الجزء العلوي: الشارات، المفضلة، الصورة، والإضافة السريعة */}
      <div className="relative w-full aspect-square bg-slate-50/70 rounded-xl overflow-hidden mb-3 flex items-center justify-center p-1">
        {/* شارة الخصم أو الشارة المخصصة */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-1 items-start">
          {hasDiscount && (
            <span className="bg-rose-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md shadow-2xs">
              -{discountPercent}%
            </span>
          )}
          {product.badge && (
            <span className="bg-emerald-700 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-2xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* زر المفضلة */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggleWishlist(productId);
          }}
          aria-label="إضافة إلى المفضلة"
          className={`absolute top-2 left-2 z-10 w-8 h-8 flex items-center justify-center rounded-full border shadow-2xs transition-all cursor-pointer ${
            isWishlisted
              ? "bg-rose-50 text-rose-600 border-rose-200"
              : "bg-white/90 hover:bg-white text-slate-500 hover:text-rose-500 border-slate-200/70"
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-rose-600" : ""}`} />
        </button>

        {/* صورة المنتج */}
        <Link
          to={`/products/${productId}`}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.coverImage}
            alt={product.title}
            className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </Link>

        {/* زر الإضافة السريعة (+) */}
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleAddToCart({ product, quantity: 1 });
          }}
          aria-label="إضافة سريعة إلى السلة"
          className={`absolute bottom-2 left-2 z-10 w-9 h-9 flex items-center justify-center rounded-xl border shadow-sm transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
            justAdded
              ? "bg-emerald-600 text-white border-emerald-600 scale-105"
              : "bg-white hover:bg-slate-900 text-slate-800 hover:text-white border-slate-200 disabled:hover:bg-white disabled:hover:text-slate-800"
          }`}
        >
          {justAdded ? (
            <Check className="w-4 h-4 stroke-[2.5]" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* 2. تفاصيل المنتج */}
      <div className="flex flex-col flex-1 justify-between gap-2">
        <div className="space-y-1.5">
          {/* العنوان */}
          <Link to={`/products/${productId}`} className="block">
            <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-800 group-hover:text-primary transition-colors line-clamp-2 leading-snug min-h-10">
              {product.title}
            </h3>
          </Link>

          {/* التقييم وعدد المراجعات + الألوان */}
          <div className="flex items-center justify-between gap-2">
            {ratingsCount > 0 || ratingValue > 0 ? (
              <div className="flex items-center gap-1 text-[12px] bg-amber-50/90 border border-amber-200/60 px-2 py-0.5 rounded-lg text-slate-800 font-bold w-fit">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{ratingValue.toFixed(1)}</span>
                <span className="text-slate-500 font-medium text-[11px]">
                  ({ratingsCount})
                </span>
              </div>
            ) : (
              <span className="text-[11px] text-slate-400 font-medium">
                لا توجد تقييمات بعد
              </span>
            )}

            {/* نقاط الألوان */}
            {colors.length > 0 && (
              <div
                className="flex items-center gap-1 overflow-hidden"
                title="الألوان المتاحة"
              >
                {colors.slice(0, 4).map((color, idx) => (
                  <span
                    key={`${color}-${idx}`}
                    style={{ backgroundColor: color }}
                    className="w-3 h-3 rounded-full border border-slate-300 shadow-2xs"
                  />
                ))}
                {colors.length > 4 && (
                  <span className="text-[10px] font-bold text-slate-400">
                    +{colors.length - 4}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. السعر والخصم وحالة التوفر */}
        <div className="pt-1.5 border-t border-slate-100">
          <div className="flex items-baseline gap-1">
            <span className="text-[18px] sm:text-[19px] font-black text-slate-900 leading-none">
              {finalPrice.toLocaleString()}
            </span>
            <span className="text-[11px] font-bold text-slate-500">جنيه</span>
          </div>

          <div className="flex items-center justify-between gap-1 min-h-5 mt-1">
            {hasDiscount ? (
              <span className="text-[12px] text-slate-400 line-through font-medium">
                {price.toLocaleString()} جنيه
              </span>
            ) : (
              <span />
            )}

            {isOutOfStock ? (
              <span className="text-[11px] font-bold text-rose-600">
                نفدت الكمية
              </span>
            ) : isLowStock ? (
              <span className="text-[11px] font-bold text-amber-600">
                باقي {product.quantity} فقط
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
