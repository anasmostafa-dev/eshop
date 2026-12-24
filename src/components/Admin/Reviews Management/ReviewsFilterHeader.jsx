import { Search, Star, ArrowUpDown } from "lucide-react";

const ReviewsFilterHeader = ({
  searchTerm,
  setSearchTerm,
  selectedRating,
  setSelectedRating,
  sortBy,
  setSortBy,
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
      {/* البحث */}
      <div className="relative w-full md:w-96">
        <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث بالنص، اسم العميل، أو المنتج..."
          className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
        />
      </div>

      {/* الفلاتر والترتيب */}
      <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
        {/* تصفية بالنجوم */}
        <div className="flex items-center gap-1.5 bg-slate-50 p-1 border border-slate-200 rounded-xl">
          <button
            onClick={() => setSelectedRating("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedRating === "all"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            الكل
          </button>
          {[5, 4, 3, 2, 1].map((stars) => (
            <button
              key={stars}
              onClick={() => setSelectedRating(stars.toString())}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedRating === stars.toString()
                  ? "bg-amber-50 text-amber-700 border border-amber-200 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <span>{stars}</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </button>
          ))}
        </div>

        {/* الترتيب */}
        <div className="flex items-center gap-2 border-r border-slate-200 pr-3 mr-1">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="newest">الأحدث أولاً</option>
            <option value="oldest">الأقدم أولاً</option>
            <option value="highest">الأعلى تقييماً</option>
            <option value="lowest">الأقل تقييماً</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ReviewsFilterHeader;
