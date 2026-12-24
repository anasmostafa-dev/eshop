import { useState, useMemo, useEffect } from "react";
import CartContainer from "@/components/Cart/CartContainer";
import CartCheckout from "@/components/Cart/CartCheckout";
import CouponsModal from "@/components/Cart/CouponsModal";
import SubTitle from "@/components/Utility/SubTitle";
import { useDispatch, useSelector } from "react-redux";
import {
  applyCouponToCart,
  clearCartOptimistic,
  getLoggedUserCart,
  removeCouponFromCart,
  removeCartItemOptimistic,
  updateCartItemQuantityOptimistic,
} from "@/Redux/Actions/cartAction";
import { getAllCoupons } from "@/Redux/Actions/couponAction";
import toast from "react-hot-toast";

const CartSkeleton = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
    <div className="lg:col-span-8 space-y-4">
      <div className="h-14 bg-white rounded-2xl border border-slate-200/80" />
      {[1, 2].map((n) => (
        <div
          key={n}
          className="h-32 bg-white rounded-2xl border border-slate-200/80"
        />
      ))}
    </div>
    <div className="lg:col-span-4">
      <div className="h-72 bg-white rounded-2xl border border-slate-200/80" />
    </div>
  </div>
);

const CartPage = () => {
  const dispatch = useDispatch();
  const [isCouponsModalOpen, setIsCouponsModalOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const user = useSelector((state) => state.auth?.user);
  const { cart, cartLoading = false } = useSelector(
    (state) => state.cart || {},
  );
  const { coupons = [] } = useSelector((state) => state.coupons || {});

  useEffect(() => {
    if (user) {
      dispatch(getLoggedUserCart());
      dispatch(getAllCoupons(1, 20));
    }
  }, [user, dispatch]);

  const normalizedItems = useMemo(() => {
    const rawItems = Array.isArray(cart?.cartItems) ? cart.cartItems : [];
    return rawItems.map((item) => {
      const prod =
        typeof item.product === "object" && item.product !== null
          ? item.product
          : {};
      return {
        ...item,
        id: item._id,
        title: prod.title || item.title || "منتج",
        image: prod.coverImage || item.coverImage || "",
        specs: item.color ? `اللون: ${item.color}` : "",
        desc: item.desc ? `المواصفات: ${item.desc}` : "",
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
      };
    });
  }, [cart]);

  const activeCouponsForModal = useMemo(() => {
    const now = new Date();
    return coupons
      .filter((c) => new Date(c.expire) >= now)
      .map((c) => ({
        id: c._id,
        code: c.name,
        title: `كوبون خصم ${c.name}`,
        description: `احصل على خصم ${c.discount}% فوري على إجمالي طلبك`,
        discountText: `خصم ${c.discount}%`,
        discountPercentage: Number(c.discount) || 0,
      }));
  }, [coupons]);

  // Optimistic Quantity Update
  const handleUpdateQuantity = async (id, newQty) => {
    if (newQty < 1) return;
    const res = await dispatch(updateCartItemQuantityOptimistic(id, newQty));
    if (!res?.ok) {
      toast.error(res?.error?.message || "تعذر تحديث الكمية");
    }
  };

  // Optimistic Remove Item
  const handleRemoveItem = async (id) => {
    const res = await dispatch(removeCartItemOptimistic(id));
    if (res?.ok) {
      toast.success("تم حذف المنتج من العربة");
    } else {
      toast.error(res?.error?.message || "تعذر حذف المنتج");
    }
  };

  // Optimistic Clear Cart
  const handleClearCart = async () => {
    if (!window.confirm("هل أنت متأكد من تفريغ السلة بالكامل؟")) return;
    const res = await dispatch(clearCartOptimistic());
    if (res?.ok) {
      setAppliedCoupon("");
      toast.success("تم تفريغ العربة بنجاح");
    } else {
      toast.error(res?.error?.message || "تعذر تفريغ العربة");
    }
  };

  // Apply Coupon
  const handleApplyCoupon = async (code) => {
    const cleanCode = code?.trim();
    if (!cleanCode) return;

    setIsApplyingCoupon(true);
    const res = await dispatch(applyCouponToCart(cleanCode));
    setIsApplyingCoupon(false);

    if (res?.ok) {
      setAppliedCoupon(cleanCode);
      setIsCouponsModalOpen(false);
      toast.success(`تم تطبيق الكوبون ${cleanCode} بنجاح`);
    } else {
      const errMsg =
        res?.error?.errors?.[0]?.msg ||
        res?.error?.message ||
        "الكوبون غير صالح أو منتهي الصلاحية";
      toast.error(errMsg);
    }
  };

  const handleRemoveCoupon = async () => {
    const res = await dispatch(removeCouponFromCart());
    if (res?.ok) {
      setAppliedCoupon("");
    } else {
      toast.error(res?.error?.message || "تعذر إلغاء الكوبون");
    }
  };

  const summary = useMemo(() => {
    const subtotal =
      typeof cart?.totalCartPrice === "number"
        ? cart.totalCartPrice
        : normalizedItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          );

    const itemCount = normalizedItems.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );

    const shipping = 0;

    // لو الباك إند رجع totalPriceAfterDiscount نحسب الفرق منه مباشرة
    let discount = 0;
    if (
      typeof cart?.totalPriceAfterDiscount === "number" &&
      cart.totalPriceAfterDiscount < subtotal
    ) {
      discount = Math.round(subtotal - cart.totalPriceAfterDiscount);
    } else if (appliedCoupon) {
      const couponObj = activeCouponsForModal.find(
        (c) => c.code.toLowerCase() === appliedCoupon.toLowerCase(),
      );
      if (couponObj) {
        discount = Math.round((subtotal * couponObj.discountPercentage) / 100);
      }
    }

    const total = Math.max(0, subtotal + shipping - discount);

    return { subtotal, itemCount, shipping, discount, total };
  }, [cart, normalizedItems, appliedCoupon, activeCouponsForModal]);

  const isCartEmpty = !cartLoading && normalizedItems.length === 0;
  const isInitialLoading = cartLoading && !cart;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 text-right font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {!isCartEmpty && <SubTitle title="عربة التسوق" />}

        {isInitialLoading ? (
          <CartSkeleton />
        ) : isCartEmpty ? (
          <div className="max-w-2xl mx-auto pt-6">
            <CartContainer
              items={normalizedItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveItem}
              onClearCart={handleClearCart}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <CartContainer
                items={normalizedItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            </div>

            <div className="lg:col-span-4">
              <CartCheckout
                summary={summary}
                onOpenCouponsModal={() => setIsCouponsModalOpen(true)}
                appliedCoupon={appliedCoupon}
                onApplyCouponCode={handleApplyCoupon}
                onRemoveCoupon={handleRemoveCoupon}
                isApplyingCoupon={isApplyingCoupon}
              />
            </div>
          </div>
        )}
      </div>

      <CouponsModal
        isOpen={isCouponsModalOpen}
        onClose={() => setIsCouponsModalOpen(false)}
        coupons={activeCouponsForModal}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
      />
    </div>
  );
};

export default CartPage;
