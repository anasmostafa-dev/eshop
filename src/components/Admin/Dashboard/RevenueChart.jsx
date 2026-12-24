const RevenueChart = () => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            المبيعات والتدفق المالي (Revenue Over Time)
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            متابعة الإيرادات اليومية مقارنة بالأسبوع الماضي
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl px-3 py-1.5 outline-none focus:border-emerald-500">
            <option>هذا الأسبوع</option>
            <option>الشهر الحالي</option>
            <option>السنة الحالية</option>
          </select>
        </div>
      </div>

      {/* SVG Area Line Chart */}
      <div className="w-full h-56 relative my-2">
        <svg
          className="w-full h-full overflow-visible"
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGradientLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line
            x1="0"
            y1="30"
            x2="500"
            y2="30"
            stroke="#f1f5f9"
            strokeDasharray="4 4"
          />
          <line
            x1="0"
            y1="75"
            x2="500"
            y2="75"
            stroke="#f1f5f9"
            strokeDasharray="4 4"
          />
          <line
            x1="0"
            y1="120"
            x2="500"
            y2="120"
            stroke="#f1f5f9"
            strokeDasharray="4 4"
          />

          {/* Area under line */}
          <path
            d="M 0 100 Q 80 30, 160 80 T 320 40 T 500 20 L 500 140 L 0 140 Z"
            fill="url(#chartGradientLight)"
          />

          {/* Line Stroke */}
          <path
            d="M 0 100 Q 80 30, 160 80 T 320 40 T 500 20"
            fill="none"
            stroke="#059669"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Points */}
          <circle
            cx="160"
            cy="80"
            r="5"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <circle
            cx="320"
            cy="40"
            r="5"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <circle
            cx="500"
            cy="20"
            r="5"
            fill="#059669"
            stroke="#ffffff"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 pt-3 border-t border-slate-100">
        <span>6 سبتمبر</span>
        <span>7 سبتمبر</span>
        <span>8 سبتمبر</span>
        <span>9 سبتمبر</span>
        <span>10 سبتمبر</span>
        <span>11 سبتمبر</span>
        <span>12 سبتمبر</span>
      </div>
    </div>
  );
};

export default RevenueChart;
