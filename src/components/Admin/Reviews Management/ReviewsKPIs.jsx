import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MessageSquare, Star, ThumbsUp, AlertCircle } from "lucide-react";
import { getReviewsStats } from "@/Redux/Actions/reviewAction";
import KpiCard from "../Dashboard/KpiCard";

const DEFAULT_STATS = {
  totalReviews: 0,
  avgRating: 0,
  positiveReviews: 0,
  needsReviewCount: 0,
  positiveRate: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const ReviewsKPIs = ({ refreshKey = 0 }) => {
  const dispatch = useDispatch();
  const { reviewStats, statsLoading } = useSelector(
    (state) => state.review || {},
  );

  useEffect(() => {
    dispatch(getReviewsStats());
  }, [dispatch, refreshKey]);

  const stats = { ...DEFAULT_STATS, ...(reviewStats || {}) };

  if (statsLoading && !reviewStats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-32 bg-white border border-slate-200/80 rounded-2xl p-5 animate-pulse flex flex-col justify-between"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-slate-200 rounded" />
              <div className="h-10 w-10 bg-slate-200 rounded-2xl" />
            </div>
            <div className="h-6 w-28 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard
        title="إجمالي التقييمات"
        value={formatNumber(stats.totalReviews)}
        subtext="جميع آراء العملاء المسجلة"
        icon={MessageSquare}
        accent="blue"
      />

      <KpiCard
        title="متوسط التقييم العام"
        value={`${Number(stats.avgRating || 0).toFixed(1)} / 5`}
        subtext="متوسط تقييمات المنتجات"
        icon={Star}
        accent="amber"
      />

      <KpiCard
        title="التقييمات الإيجابية"
        value={formatNumber(stats.positiveReviews)}
        subtext={`نسبة الإيجابية: ${formatNumber(stats.positiveRate)}% (4-5 نجوم)`}
        icon={ThumbsUp}
        accent="emerald"
      />

      <KpiCard
        title="تقييمات تحتاج مراجعة"
        value={formatNumber(stats.needsReviewCount)}
        subtext="تقييمات 1 إلى 2 نجمة"
        icon={AlertCircle}
        accent="rose"
      />
    </div>
  );
};

export default ReviewsKPIs;
