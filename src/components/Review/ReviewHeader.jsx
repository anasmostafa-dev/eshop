import { MessageSquare, RotateCcw } from "lucide-react";

const ReviewHeader = ({ onResetFilters }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-primary" />
          مركز التقييمات والمراجعات الشامل
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          استكشف آراء وتجارب العملاء الحقيقيين بجميع التفاصيل والفلاتر المتقدمة
        </p>
      </div>

      <button
        onClick={onResetFilters}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-red-600 bg-slate-100 hover:bg-red-50 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        إعادة ضبط الفلاتر
      </button>
    </div>
  );
};

export default ReviewHeader;