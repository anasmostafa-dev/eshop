import { Filter } from "lucide-react";
import ReviewCard from "@/components/Review/ReviewCard";
import AppPagination from "../Utility/pagination";

const ReviewContainer = ({ reviews }) => {
  if (reviews.length === 0) {
    return (
      <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
        <Filter className="w-10 h-10 text-slate-300 mx-auto" />
        <h3 className="text-base font-bold text-slate-800">
          لا توجد مراجعات تطابق الفلاتر
        </h3>
        <p className="text-xs text-slate-500">
          جرب تغيير الفلاتر أو تفريغ البحث للحصول على نتائج أكثر.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {reviews.map((rev) => (
          <ReviewCard key={rev.id} review={rev} showProductInfo={true} />
        ))}
      </div>
      {/* Pagination في الأسفل */}
      <div className="mt-8">
        <AppPagination totalPages={20} />
      </div>
    </>
  );
};

export default ReviewContainer;
