import {
  Search,
  Star,
  CheckCircle2,
  Image as ImageIcon,
  SlidersHorizontal,
} from "lucide-react";

const ReviewSideFilters = ({
  filteredCount,
  searchTerm,
  setSearchTerm,
  selectedRating,
  setSelectedRating,
  onlyVerified,
  setOnlyVerified,
  onlyWithImages,
  setOnlyWithImages,
  selectedTag,
  setSelectedTag,
  tagsList = [],
}) => {
  return (
    <div className="lg:col-span-4 space-y-5">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-6 sticky top-4">
        {/* عنوان السايدبار والعدد */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            خيارات الفلترة
          </span>
          <span className="text-[11px] font-bold text-slate-400">
            ({filteredCount}) مراجعة
          </span>
        </div>

        {/* 1. البحث بالنص */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 block">
            بحث في المراجعات:
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث باسم العميل، المنتج، أو كلمة..."
              className="w-full text-xs p-2.5 pr-9 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute top-3 right-3" />
          </div>
        </div>

        {/* 2. فلتر النجوم */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            التصنيف حسب التقييم:
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              onClick={() => setSelectedRating("all")}
              className={`py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                selectedRating === "all"
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-slate-50 text-slate-600 border-slate-200"
              }`}
            >
              الكل
            </button>
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => setSelectedRating(String(star))}
                className={`flex items-center justify-center gap-1 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  selectedRating === String(star)
                    ? "bg-amber-400 text-slate-900 border-amber-400"
                    : "bg-slate-50 text-slate-600 border-slate-200"
                }`}
              >
                <span>{star}</span>
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              </button>
            ))}
          </div>
        </div>

        {/* 3. الشارات والتأكيد */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <label className="text-xs font-bold text-slate-700 block">
            نوع المراجعة:
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyVerified}
              onChange={(e) => setOnlyVerified(e.target.checked)}
              className="rounded text-primary focus:ring-primary w-4 h-4"
            />
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              مشتريين مؤكدين فقط
            </span>
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyWithImages}
              onChange={(e) => setOnlyWithImages(e.target.checked)}
              className="rounded text-primary focus:ring-primary w-4 h-4"
            />
            <span className="flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
              تحتوي على صور/وسائط
            </span>
          </label>
        </div>

        {/* 4. الكلمات المفتاحية / الانطباعات */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label className="text-xs font-bold text-slate-700 block">
            حسب موضوع المراجعة:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {tagsList.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  selectedTag === tag
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSideFilters;