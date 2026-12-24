const KpiCard = ({
  title,
  value,
  subtext,
  icon: Icon,
  accent = "emerald", // "emerald" | "blue" | "amber" | "violet" | "rose"
}) => {
  const stylesMap = {
    emerald: {
      iconBox: "bg-emerald-50 text-emerald-600 border-emerald-200/80",
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
      topBar: "from-emerald-500 to-teal-400",
      glow: "group-hover:shadow-emerald-100/70",
    },
    blue: {
      iconBox: "bg-sky-50 text-sky-600 border-sky-200/80",
      badge: "bg-sky-50 text-sky-700 border-sky-200/70",
      topBar: "from-sky-500 to-indigo-400",
      glow: "group-hover:shadow-sky-100/70",
    },
    amber: {
      iconBox: "bg-amber-50 text-amber-600 border-amber-200/80",
      badge: "bg-amber-50 text-amber-700 border-amber-200/70",
      topBar: "from-amber-500 to-orange-400",
      glow: "group-hover:shadow-amber-100/70",
    },
    violet: {
      iconBox: "bg-violet-50 text-violet-600 border-violet-200/80",
      badge: "bg-violet-50 text-violet-700 border-violet-200/70",
      topBar: "from-violet-500 to-purple-400",
      glow: "group-hover:shadow-violet-100/70",
    },
    rose: {
      iconBox: "bg-rose-50 text-rose-600 border-rose-200/80",
      badge: "bg-rose-50 text-rose-700 border-rose-200/70",
      topBar: "from-rose-500 to-pink-400",
      glow: "group-hover:shadow-rose-100/70",
    },
  };

  const theme = stylesMap[accent] || stylesMap.emerald;

  return (
    <div
      className={`group relative overflow-hidden bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl p-5 shadow-xs hover:shadow-md ${theme.glow} transition-all duration-200 flex flex-col justify-between`}
    >
      {/* شريط لوني علوي رفيع يدي لمسة داش بورد احترافية */}
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-l ${theme.topBar} opacity-85 group-hover:opacity-100 transition-opacity`}
      />

      <div className="flex items-start justify-between gap-3 pt-1">
        <div className="space-y-1">
          <span className="text-xs font-bold text-slate-500 block">
            {title}
          </span>
          <h3 className="text-md font-black text-slate-900 tracking-tight tabular-nums">
            {value}
          </h3>
        </div>

        {Icon && (
          <div
            className={`p-3 rounded-2xl border shrink-0 transition-transform duration-200 group-hover:scale-105 ${theme.iconBox}`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {subtext && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span
            className={`inline-flex items-center font-bold text-[11px] px-2 py-0.5 rounded-md border ${theme.badge}`}
          >
            {subtext}
          </span>
        </div>
      )}
    </div>
  );
};

export default KpiCard;
