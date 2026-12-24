/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { Star, X, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const EditReviewModal = ({
  review,
  isOpen,
  isSubmitting = false,
  onClose,
  onSubmit,
}) => {
  const [editTitle, setEditTitle] = useState("");
  const [editRating, setEditRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (isOpen && review) {
      setEditTitle(review.title ?? review.comment ?? "");
      setEditRating(Number(review.rating) || 5);
      setHoverRating(0);
    }
  }, [isOpen, review]);

  if (!isOpen || !review) return null;

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (!editTitle.trim()) {
      toast.error("من فضلك اكتب نص التقييم");
      return;
    }

    onSubmit?.({
      reviewId: review._id || review.id,
      data: {
        title: editTitle.trim(),
        rating: editRating,
      },
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-2xs flex items-center justify-center p-4"
      onClick={() => {
        if (!isSubmitting) onClose?.();
      }}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-6 space-y-4 text-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* رأس المودال */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-black text-slate-900">تعديل التقييم</h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="إغلاق نافذة التعديل"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* فورم التعديل */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div
            className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-slate-200"
            onMouseLeave={() => setHoverRating(0)}
          >
            <span className="text-xs font-bold text-slate-700">التقييم:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= (hoverRating || editRating);
                return (
                  <button
                    type="button"
                    key={star}
                    disabled={isSubmitting}
                    onMouseEnter={() => setHoverRating(star)}
                    onClick={() => setEditRating(star)}
                    aria-label={`تعديل التقييم إلى ${star} من 5`}
                    className="cursor-pointer hover:scale-110 transition-transform disabled:opacity-60"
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
            value={editTitle}
            disabled={isSubmitting}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="عدّل نص التقييم..."
            className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none disabled:opacity-60"
          />

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer disabled:opacity-60"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary/90 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>جاري الحفظ...</span>
                </>
              ) : (
                <span>حفظ التعديلات</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditReviewModal;
