import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, Sparkles } from "lucide-react";

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const COLOR_NAMES = {
    "#000000": "أسود",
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
  };

  if (!item) return null;

  const populatedProduct =
    typeof item.product === "object" && item.product !== null
      ? item.product
      : {};

  const itemId = item._id || item.id;
  const productId =
    populatedProduct._id ||
    populatedProduct.id ||
    item.productId ||
    item.product;

  const title = populatedProduct.title || item.title || "منتج من المتجر";
  const image =
    populatedProduct.coverImage || populatedProduct.image || item.image || "";
  const specs = item.specs || (item.color ? `اللون: ${item.color}` : "");
  const description =
    populatedProduct.desc || (item.desc ? `المواصفات: ${item.desc}` : "");

  const unitPrice = Number(item.price) || Number(populatedProduct.price) || 0;
  const quantity = Number(item.quantity) || 1;
  const lineTotal = unitPrice * quantity;
  const isExpress = Boolean(
    item.isExpress ?? populatedProduct.isExpress ?? true,
  );

  const handleRemoveClick = async () => {
    if (isRemoving || !onRemove) return;
    setIsRemoving(true);
    try {
      await onRemove(itemId);
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs transition-all hover:border-slate-300 relative group">
      {/* Badge Express */}
      {isExpress && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-md uppercase tracking-wider inline-flex items-center gap-1 shadow-xs">
            <Sparkles className="w-3 h-3 fill-slate-950 text-slate-950" />
            إكسبرس
          </span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        {/* Image */}
        <Link
          to={productId ? `/products/${productId}` : "#"}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-slate-50 p-2 border border-slate-100 shrink-0 flex items-center justify-center self-center sm:self-start overflow-hidden"
        >
          {image ? (
            <img
              src={image}
              alt={title}
              className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-200"
              loading="lazy"
            />
          ) : (
            <div className="text-[11px] font-bold text-slate-400 text-center">
              لا توجد صورة
            </div>
          )}
        </Link>

        {/* Details */}
        <div className="flex-1 space-y-2 w-full">
          <div className="pl-0 sm:pl-16">
            <Link
              to={productId ? `/products/${productId}` : "#"}
              className="block"
            >
              <h3 className="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug line-clamp-2 group-hover/title:text-blue-600 transition-colors">
                {title}
              </h3>
            </Link>

            {description && (
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 break-all sm:break-words max-w-2xl">
                {description}
              </p>
            )}

            {(item.color || specs) && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {item.color ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 bg-slate-100/90 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                    <span
                      className="w-3 h-3 rounded-full border border-black/15 shrink-0 shadow-2xs"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>اللون:</span>
                    <span className="text-slate-900">
                      {COLOR_NAMES[item.color.toLowerCase()] || item.color}
                    </span>
                  </span>
                ) : (
                  specs && (
                    <span className="inline-flex items-center text-[11px] font-bold text-slate-700 bg-slate-100/90 border border-slate-200/80 px-2.5 py-1 rounded-lg">
                      {specs}
                    </span>
                  )
                )}
              </div>
            )}
          </div>

          {/* Price & Quantity Actions */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100/80 mt-3">
            <div className="flex flex-wrap items-baseline gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-black text-slate-900">
                  {unitPrice.toLocaleString()}
                </span>
                <span className="text-xs font-bold text-slate-500">ج.م</span>
              </div>

              {quantity > 1 && (
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50/80 px-2 py-0.5 rounded-md">
                  الإجمالي: {lineTotal.toLocaleString()} ج.م
                </span>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50/50 p-0.5">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity?.(itemId, quantity + 1)}
                  aria-label="زيادة الكمية"
                  className="w-7 h-7 rounded-lg bg-white shadow-xs flex items-center justify-center text-slate-700 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>

                <span className="w-8 text-center text-xs font-black text-slate-800">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() => onUpdateQuantity?.(itemId, quantity - 1)}
                  disabled={quantity <= 1}
                  aria-label="تقليل الكمية"
                  className="w-7 h-7 rounded-lg bg-white shadow-xs flex items-center justify-center text-slate-700 hover:bg-slate-100 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleRemoveClick}
                disabled={isRemoving}
                className="w-8 h-8 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 disabled:opacity-50 flex items-center justify-center transition-colors cursor-pointer"
                title="حذف المنتج"
                aria-label="حذف المنتج"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
