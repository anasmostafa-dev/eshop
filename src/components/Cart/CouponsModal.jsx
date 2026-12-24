import { useEffect } from "react";
import { X, Ticket, Sparkles } from "lucide-react";
import CouponItem from "./CouponItem";

const CouponsModal = ({
  isOpen,
  onClose,
  coupons = [],
  appliedCoupon = "",
  onApplyCoupon,
  isApplying = false,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isApplying) {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isApplying, onClose]);

  if (!isOpen) return null;

  const couponList = Array.isArray(coupons) ? coupons : [];

  const handleSelectCoupon = async (code) => {
    if (!onApplyCoupon || isApplying) return;
    await onApplyCoupon(code);
  };

  return (
    <div
      onClick={() => {
        if (!isApplying) onClose?.();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="العروض والكوبونات المتاحة"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-slate-100 text-right dir-rtl"
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <Ticket className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                العروض والكوبونات المتاحة
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                اختر العرض المناسب لتطبيقه مباشرة على عربتك
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isApplying}
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
          {couponList.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-700">
                لا توجد كوبونات نشطة حالياً
              </p>
              <p className="text-xs text-slate-400">
                يمكنك تجربة إدخال كود كوبون يدوياً من ملخص الطلب.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
                <span>الكوبونات والعروض المتاحة</span>
                <span>{couponList.length} عروض</span>
              </div>

              {couponList.map((coupon) => {
                const couponCode = coupon.code || coupon.name;
                return (
                  <CouponItem
                    key={coupon.id || coupon._id || couponCode}
                    coupon={coupon}
                    appliedCoupon={appliedCoupon}
                    isApplied={
                      Boolean(appliedCoupon) &&
                      appliedCoupon.toLowerCase() === couponCode?.toLowerCase()
                    }
                    isApplying={isApplying}
                    onApply={(code) => handleSelectCoupon(code || couponCode)}
                  />
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CouponsModal;