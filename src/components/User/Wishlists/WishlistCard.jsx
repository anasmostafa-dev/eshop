import { ShoppingCart, Heart, Check, CheckCircle2, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import useAddToCartHook from "@/components/Custom-Hook/Cart/useAddToCartHook";

const WishlistCard = ({ item, onRemove }) => {
  const { handleAddToCart, justAdded } = useAddToCartHook();

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden border-t-4 border-t-blue-600 flex flex-col justify-between transition-all hover:shadow-md">
      {/* Card Body */}
      <Link to={`/products/${item._id}`}>
        <div className="p-4 flex items-center justify-between gap-4">
          {/* تفاصيل المنتج */}
          <div className="space-y-1.5 flex-1">
            <h3 className="text-sm font-black text-slate-900 line-clamp-1">
              {item.title}
            </h3>
            <p className="text-sm font-extrabold text-slate-950">
              {item.price}
            </p>
            <p className="text-xs font-semibold text-slate-400">{item.specs}</p>

            {/* حالة التوفر */}
            <div className="pt-1 flex items-center gap-1.5 text-[11px] font-bold">
              {item.inStock ? (
                <>
                  <CheckCircle2
                    size={14}
                    className="text-emerald-500 fill-emerald-100"
                  />
                  <span className="text-emerald-600">متوفر</span>
                </>
              ) : (
                <>
                  <XCircle size={14} className="text-rose-500" />
                  <span className="text-rose-500">غير متوفر</span>
                </>
              )}
            </div>
          </div>

          {/* صورة المنتج */}
          <div className="w-20 h-20 bg-slate-50 rounded-xl border border-slate-100 p-1 flex-shrink-0 flex items-center justify-center overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover rounded-lg"
              loading="lazy"
            />
          </div>
        </div>
      </Link>

      {/* Card Footer Actions */}
      <div className="border-t border-slate-100 bg-slate-50/50 py-2.5 px-4 flex items-center justify-around text-xs font-bold text-slate-600">
        <button
          onClick={() => onRemove(item._id)}
          className="flex items-center gap-1.5 text-rose-500 hover:text-rose-600 transition-colors py-1 px-2 rounded-lg hover:bg-rose-50"
        >
          <Heart size={15} className="fill-rose-500 text-rose-500" />
          <span>إزالة</span>
        </button>

        <div className="h-4 w-[1px] bg-slate-200" />

        <button
          type="button"
          disabled={!item.inStock}
          onClick={() =>
            handleAddToCart({
              product: item.product,
              quantity: 1,
            })
          }
          className={`flex items-center gap-1.5 transition-colors py-1 px-2 rounded-lg disabled:opacity-45 disabled:cursor-not-allowed ${
            justAdded
              ? "text-emerald-600 bg-emerald-50"
              : "text-slate-700 hover:text-blue-600 hover:bg-blue-50"
          }`}
        >
          {justAdded ? <Check size={15} /> : <ShoppingCart size={15} />}
          <span>{justAdded ? "تمت الإضافة" : "أضف للعربة"}</span>
        </button>
      </div>
    </div>
  );
};

export default WishlistCard;
