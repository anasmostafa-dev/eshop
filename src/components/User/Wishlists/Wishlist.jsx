import { useEffect, useState } from "react";
import WishlistCard from "./WishlistCard";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import {
  getUserWishlist,
  removeProductFromWishlist,
} from "@/Redux/Actions/wishlistAction";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";

const Wishlist = () => {
  const dispatch = useDispatch();
  const [removingId, setRemovingId] = useState(null);

  const wishlistState = useSelector((state) => state.wishlist || {});

  const { wishlist, loading } = wishlistState;

  useEffect(() => {
    dispatch(getUserWishlist());
  }, [dispatch]);

  const handleRemoveFromWishlist = async (productId) => {
    try {
      setRemovingId(productId);
      await dispatch(removeProductFromWishlist(productId));
      await dispatch(getUserWishlist());
      console.log("Remove from wishlist:", productId);
    } finally {
      setRemovingId(null);
    }
  };

  const formatCardItem = (prod) => {
    const product = prod?.product || prod;
    const id = product?._id;
    const priceValue =
      product?.priceAfterDiscount && product?.priceAfterDiscount > 0
        ? product.priceAfterDiscount
        : product?.price;

    return {
      product,
      _id: id,
      title: product?.title || "منتج بدون عنوان",
      price:
        typeof priceValue === "number"
          ? `${priceValue} جنيه`
          : priceValue || "",
      specs: product?.category?.name || product?.brand?.name || "",
      inStock: product?.quantity >= 1 ? true : false,
      image: product?.coverImage || "https://placehold.co/150x150?text=Product",
    };
  };

  return (
    <section
      dir="rtl"
      className="w-full min-h-screen bg-slate-50 py-6 px-4 sm:px-8 font-sans select-none text-right"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header الصفحة */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900">
                قائمة المفضلة (Wishlist)
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {wishlist.length > 0
                  ? `لديك ${wishlist.length} منتجات محفوظة في المفضلة`
                  : "احتفظ بالمنتجات اللي تعجبك عشان ترجع لها في أي وقت"}
              </p>
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors w-fit"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>متابعة التسوق</span>
          </Link>
        </div>

        {/* محتوى الصفحة */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner />
          </div>
        ) : wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wishlist.map((rawItem) => {
              const formattedItem = formatCardItem(rawItem);
              return (
                <div
                  key={formattedItem._id}
                  className={
                    removingId === formattedItem._id
                      ? "opacity-60 pointer-events-none transition-opacity"
                      : "transition-opacity"
                  }
                >
                  <WishlistCard
                    item={formattedItem}
                    onRemove={handleRemoveFromWishlist}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          /* حالة القائمة الفاضية */
          <div className="bg-white rounded-2xl border border-slate-200/90 p-12 text-center space-y-4 shadow-2xs">
            <div className="w-16 h-16 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
              <Trash2 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-black text-slate-800">
                قائمة المفضلة فارغة حالياً
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                اضغط على أيقونة القلب في أي منتج لإضافته هنا والوصول إليه
                بسهولة.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
            >
              تصفح المنتجات الآن
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
