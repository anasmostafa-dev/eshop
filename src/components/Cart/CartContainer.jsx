import { ShoppingBag, Trash2 } from "lucide-react";
import CartItem from "./CartItem";

const CartContainer = ({
  items = [],
  onUpdateQuantity,
  onRemove,
  onClearCart,
}) => {
  if (!items || items.length === 0) {
    return (
      <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-4">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-800">
            عربة التسوق فارغة
          </h3>
          <p className="text-xs text-slate-500">
            لم تقم بإضافة أي منتجات إلى العربة حتى الآن.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <span>منتجات العربة</span>
          <span className="text-xs font-bold text-slate-400">
            ({items.length})
          </span>
        </h2>

        <button
          type="button"
          onClick={onClearCart}
          className="text-xs font-bold text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          تفريغ السلة بالكامل
        </button>
      </div>
      {items.map((item) => (
        <CartItem
          key={item._id}
          item={item}
          onUpdateQuantity={onUpdateQuantity}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default CartContainer;
