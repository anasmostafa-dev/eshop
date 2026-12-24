const ProductTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "overview", label: "نظرة عامة على المنتج" },
    { id: "reviews", label: "التقييم والمراجعات" },
  ];

  return (
    <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-y border-slate-200 py-2 my-6">
      <div className="flex justify-center gap-2 sm:gap-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-slate-900 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductTabs;
