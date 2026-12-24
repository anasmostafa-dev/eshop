// ProductOverview.jsx
export const ProductOverview = ({ description }) => (
  <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4 text-right">
    <h2 className="text-lg font-bold text-slate-900">نظرة عامة على المنتج</h2>
    <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
      {description}
    </p>
  </div>
);

// ProductSpecifications.jsx
export const ProductSpecifications = ({ specs = [] }) => (
  <div className="bg-white rounded-2xl p-6 border border-slate-200/80 space-y-4 text-right">
    <h2 className="text-lg font-bold text-slate-900">خصائص المنتج</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
      {specs.map((item, idx) => (
        <div
          key={idx}
          className="flex justify-between p-3 bg-slate-50 rounded-lg text-xs sm:text-sm"
        >
          <span className="text-slate-500 font-medium">{item.label}</span>
          <span className="text-slate-900 font-bold">{item.value}</span>
        </div>
      ))}
    </div>
  </div>
);

export default ProductOverview;
