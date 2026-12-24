import {
  Star,
  MessageSquarePlus,
  ArrowLeft,
  Loader2,
  Trash2,
} from "lucide-react";
import ReviewCard from "../Review/ReviewCard";
import EditReviewModal from "../Review/EditReviewModal";
import useProductReviewsHook from "../Custom-Hook/reviews/productReviewsHook";

const ProductReviews = ({
  rating = 0,
  reviewsCount = 0,
  productId: propProductId,
}) => {
  const [
    totalReviews,
    handleSubmit,
    setHoverRating,
    selectedRating,
    hoverRating,
    isSubmitting,
    setSelectedRating,
    title,
    setTitle,
    reviewsList,
    reviewsLoading,
    openDeleteModal,
    handleOpenEditModal,
    user,
    navigate,
    productId,
    editingReview,
    deletingReviewId,
    handleCloseEditModal,
    handleUpdateReviewSubmit,
    isUpdating,
    isDeleting,
    closeDeleteModal,
    handleConfirmDelete,
  ] = useProductReviewsHook(propProductId, reviewsCount);
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200/80 space-y-8 text-right">
      {/* 1. الهيدر والملخص العام للتقييمات */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            تقييمات ومراجعات المنتج
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            بناءً على {Number(totalReviews).toLocaleString()} تقييم من مستخدمين
            حقيقيين
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-xl border border-slate-200/60 self-start md:self-auto">
          <div className="text-center pl-4 border-l border-slate-200">
            <span className="text-3xl font-black text-slate-900 leading-none">
              {Number(rating || 0).toFixed(1)}
            </span>
            <span className="text-[10px] font-bold text-slate-400 block mt-1">
              من 5
            </span>
          </div>
          <div>
            <div className="flex gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(Number(rating) || 0)
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-emerald-600">
              تقييمات العملاء الفعلية
            </span>
          </div>
        </div>
      </div>

      {/* 2. نموذج إضافة مراجعة جديدة */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-50/70 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <MessageSquarePlus className="w-4 h-4 text-primary" />
            أضف تقييمك ورأيك في المنتج
          </span>

          <div
            className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200"
            onMouseLeave={() => setHoverRating(0)}
          >
            <span className="text-xs font-bold text-slate-600 ml-2">
              تقييمك:
            </span>
            {[1, 2, 3, 4, 5].map((star) => {
              const active = star <= (hoverRating || selectedRating);
              return (
                <button
                  type="button"
                  key={star}
                  disabled={isSubmitting}
                  onMouseEnter={() => setHoverRating(star)}
                  onClick={() => setSelectedRating(star)}
                  className="cursor-pointer hover:scale-110 transition-transform disabled:opacity-60"
                  aria-label={`تقييم ${star} من 5`}
                >
                  <Star
                    className={`w-5 h-5 transition-colors ${
                      active
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <textarea
          rows={3}
          value={title}
          disabled={isSubmitting}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="اكتب تجربتك مع المنتج هنا بكل شفافية (جودة الخامات، السرعة، الأداء...)"
          className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none disabled:opacity-60"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>جاري الإرسال...</span>
              </>
            ) : (
              <span>إرسال المراجعة</span>
            )}
          </button>
        </div>
      </form>

      {/* 3. قائمة المراجعات الفعلية من الداتابيز */}
      <div className="space-y-4">
        {reviewsLoading && reviewsList.length === 0 ? (
          <div className="flex items-center justify-center py-8 text-slate-500 text-xs font-bold gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-primary" />
            <span>جاري تحميل التقييمات...</span>
          </div>
        ) : reviewsList.length > 0 ? (
          reviewsList
            .slice(0, 5)
            .map((rev) => (
              <ReviewCard
                key={rev._id || rev.id}
                review={rev}
                currentUser={user}
                onEdit={handleOpenEditModal}
                onDelete={openDeleteModal}
              />
            ))
        ) : (
          <div className="text-center py-8 bg-slate-50/60 rounded-xl border border-dashed border-slate-200 text-xs font-bold text-slate-500">
            لا توجد تقييمات لهذا المنتج بعد — كن أول من يشارك رأيه!
          </div>
        )}
      </div>

      {/* 4. زر التوجيه لصفحة كل المراجعات */}
      {reviewsList.length > 0 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => navigate(`/products/${productId}/reviews`)}
            className="bg-primary hover:bg-primary/90 text-white font-bold text-xs sm:text-sm px-8 py-3 rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center gap-2"
          >
            <span>عرض كافة المراجعات والتفاصيل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 5. مودال التعديل */}
      <EditReviewModal
        review={editingReview}
        isOpen={Boolean(editingReview)}
        isSubmitting={isUpdating}
        onClose={handleCloseEditModal}
        onSubmit={handleUpdateReviewSubmit}
      />

      {/* 6. مودال تأكيد الحذف */}
      {deletingReviewId && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900">
                  تأكيد حذف التقييم
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  هل أنت متأكد من حذف هذا التقييم؟ لا يمكن التراجع عن هذا
                  الإجراء.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer disabled:opacity-60"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>جاري الحذف...</span>
                  </>
                ) : (
                  <span>حذف التقييم</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductReviews;
