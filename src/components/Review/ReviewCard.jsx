import { Star, CheckCircle2, Pencil, Trash2 } from "lucide-react";

const ReviewCard = ({
  review,
  currentUser,
  showProductInfo = false,
  onEdit,
  onDelete,
}) => {
  if (!review) return null;

  const reviewId = review._id || review.id;
  const reviewTitle = review.title ?? review.comment ?? "";
  const reviewRating = Number(review.rating) || 0;

  // استخراج اسم المستخدم وصورته سواء كان user عبارة عن object (populated) أو ID فقط
  const populatedUser =
    typeof review.user === "object" && review.user !== null
      ? review.user
      : null;

  const userName = populatedUser?.name || "مستخدم";
  const userAvatar =
    populatedUser?.profileImg ||
    populatedUser?.avatar ||
    review.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=random&color=fff`;

  // مقارنة ID المستخدم الحالي مع صاحب التقييم
  const currentUserId = currentUser?._id;
  const reviewOwnerId =
    populatedUser?._id ||
    (typeof review.user === "string" ? review.user : review.user?.toString?.());

  const isOwner = Boolean(
    currentUserId &&
    reviewOwnerId &&
    String(currentUserId) === String(reviewOwnerId),
  );

  // تنسيق التاريخ بالعربي
  const formattedDate = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : review.date || "";

  const productTitle =
    typeof review.product === "object" && review.product !== null
      ? review.product.title
      : review.productName;

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-slate-100 hover:border-slate-200 bg-white transition-all space-y-3 text-right">
      {/* 1. اسم المنتج (يظهر فقط في صفحة كل المراجعات الشاملة) */}
      {showProductInfo && productTitle && (
        <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs mb-2">
          <span className="font-bold text-slate-700">{productTitle}</span>
          {formattedDate && (
            <span className="text-[10px] text-slate-400 font-medium">
              {formattedDate}
            </span>
          )}
        </div>
      )}

      {/* 2. بيانات العميل والتقييم بالنجوم وأزرار صاحب التقييم */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={userAvatar}
            alt={userName}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-slate-200 shadow-2xs shrink-0"
            loading="lazy"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {userName}
              </h4>
              {review.verified && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  مشتري مؤكد
                </span>
              )}
            </div>
            {!showProductInfo && formattedDate && (
              <span className="text-[11px] text-slate-400 font-medium">
                {formattedDate}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* تقييم النجوم */}
          <div className="flex items-center gap-0.5 bg-amber-50 px-2 py-1 rounded-md border border-amber-200/50">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < reviewRating
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-200"
                }`}
              />
            ))}
          </div>

          {/* أزرار التعديل والحذف تظهر فقط لصاحب التقييم */}
          {isOwner && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onEdit?.(review)}
                title="تعديل التقييم"
                aria-label="تعديل التقييم"
                className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-200 transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete?.(reviewId)}
                title="حذف التقييم"
                aria-label="حذف التقييم"
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. نص المراجعة */}
      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal pt-1">
        {reviewTitle}
      </p>

      {/* 4. صور مرفقة مع المراجعة (إن وجدت) */}
      {review.images && review.images.length > 0 && (
        <div className="flex gap-2 pt-1">
          {review.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="صورة مرفقة"
              className="w-16 h-16 rounded-xl object-cover border border-slate-200 cursor-pointer hover:opacity-90 transition-opacity"
              loading="lazy"
            />
          ))}
        </div>
      )}

      {/* 5. الوسوم (إن وجدت) */}
      {review.tags && review.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-50">
          {review.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-bold"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewCard;
