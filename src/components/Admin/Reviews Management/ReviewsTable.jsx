import { Star, Trash2, Calendar, User, MessageSquare, Loader2 } from "lucide-react";

const ReviewsTable = ({ reviews = [], onDelete, deletingReviewId = null }) => {
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${
              star <= rating
                ? "fill-amber-400 text-amber-400"
                : "text-slate-200 fill-slate-100"
            }`}
          />
        ))}
      </div>
    );
  };

  if (reviews.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
        <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h3 className="text-sm font-bold text-slate-700">
          لا توجد تقييمات مطابقة
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          جرب تغيير خيارات البحث أو التصفية.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-slate-600">
          <thead className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <tr>
              <th className="py-3.5 px-4">المنتج</th>
              <th className="py-3.5 px-4">العميل</th>
              <th className="py-3.5 px-4">التقييم</th>
              <th className="py-3.5 px-4">محتوى التقييم</th>
              <th className="py-3.5 px-4">التاريخ</th>
              <th className="py-3.5 px-4 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold">
            {reviews.map((review) => {
              const isDeleting = deletingReviewId === review._id;

              return (
                <tr
                  key={review._id}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  {/* المنتج */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                        <img src={review?.product?.coverImage} alt="" />
                      </div>
                      <span
                        title={review?.product?.title}
                        className="font-bold text-slate-800 line-clamp-1 max-w-[160px] font-mono text-[11px]"
                      >
                        {review?.product?.title}
                      </span>
                    </div>
                  </td>

                  {/* العميل */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] shrink-0">
                        <User className="w-3 h-3" />
                      </div>
                      <span className="text-slate-700 truncate max-w-[140px]">
                        {review?.user?.name}
                      </span>
                    </div>
                  </td>

                  {/* النجوم */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col gap-1">
                      {renderStars(review.rating)}
                      <span className="text-[10px] text-slate-400 font-bold">
                        {Number(review.rating) || 0} من 5
                      </span>
                    </div>
                  </td>

                  {/* العنوان والنص */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <p className="font-bold text-slate-900 break-words">
                      {review.title || "بدون عنوان"}
                    </p>
                  </td>

                  {/* التاريخ */}
                  <td className="py-3.5 px-4 text-slate-400 text-[11px] whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {review.createdAt
                          ? new Date(review.createdAt).toLocaleDateString(
                              "ar-EG",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )
                          : "---"}
                      </span>
                    </div>
                  </td>

                  {/* الإجراءات */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onDelete?.(review._id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 disabled:opacity-50 disabled:pointer-events-none rounded-lg transition-all cursor-pointer inline-flex items-center justify-center"
                      title="حذف التقييم"
                    >
                      {isDeleting ? (
                        <Loader2 className="w-4 h-4 animate-spin text-rose-600" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReviewsTable;
