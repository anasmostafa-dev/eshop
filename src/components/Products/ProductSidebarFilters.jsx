/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  Star,
  ChevronLeft,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getSubCategoriesOnCategory } from "@/Redux/Actions/subCategoryAction";
import { getAllBrand } from "@/Redux/Actions/brandAction";
import { getAllCategory } from "@/Redux/Actions/categoryAction";

export default function ProductSidebarFilters({ filters, setFilters }) {
  // get categories filtering
  const dispatch = useDispatch();
  const categoryRes = useSelector((state) => state.allCategory.category);
  const categories = categoryRes?.data;

  // get subcategories filtering
  const subCategoryRes = useSelector((state) => state.subCategory?.subcategory);
  const subCategoriesList = subCategoryRes?.data;
  const subCategoryLoading = useSelector((state) => state.subCategory?.loading);

  // get brands filtering
  const [brandSearch, setBrandSearch] = useState("");
  const [openSections, setOpenSections] = useState({
    category: true,
    brand: true,
    price: true,
    rating: true,
    express: true,
  });

  const [expandedCategoryId, setExpandedCategoryId] = useState(null);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  useEffect(() => {
    setPriceFrom(filters?.priceFrom ?? "");
    setPriceTo(filters?.priceTo ?? "");
  }, [filters?.priceFrom, filters?.priceTo]);

  useEffect(() => {
    dispatch(getAllCategory(20, 1, ""));
    dispatch(getAllBrand());
  }, [dispatch]);

  const handleApplyPrice = () => {
    setFilters((prev) => ({
      ...prev,
      priceFrom: priceFrom !== "" ? Number(priceFrom) : "",
      priceTo: priceTo !== "" ? Number(priceTo) : "",
    }));
  };

  const handleRatingChange = (stars) => {
    setFilters((prev) => ({
      ...prev,
      rating: prev.rating === stars ? null : stars, // الضغط تاني يلغي الفلتر
    }));
  };

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategoryClick = (catId) => {
    if (expandedCategoryId === catId) {
      setExpandedCategoryId(null);
    } else {
      setExpandedCategoryId(catId);
      dispatch(getSubCategoriesOnCategory(catId));
    }
  };

  const handleCategoryCheck = (cat, isChecked) => {
    const catId = cat._id || cat.id;
    setFilters((prev) => {
      const current = prev.categories || [];
      const updated = isChecked
        ? [...current, { id: catId, name: cat.name }]
        : current.filter((item) => String(item.id) !== String(catId));
      return { ...prev, categories: updated };
    });
  };

  const handleSubCategoryCheck = (sub, isChecked) => {
    const subId = sub._id || sub.id;
    setFilters((prev) => {
      const current = prev.subcategories || [];
      const updated = isChecked
        ? [...current, { id: subId, name: sub.name }]
        : current.filter((item) => String(item.id) !== String(subId));
      return { ...prev, subcategories: updated };
    });
  };

  const handleBrandCheck = (brand, isChecked) => {
    const brandId = brand._id || brand.id;
    setFilters((prev) => {
      const current = prev.brands || [];
      const updated = isChecked
        ? [...current, { id: brandId, name: brand.name }]
        : current.filter((item) => String(item.id) !== String(brandId));
      return { ...prev, brands: updated };
    });
  };

  // delete all filters
  const handleResetCategories = () => {
    setFilters((prev) => ({
      ...prev,
      categories: [],
      subcategories: [],
    }));
  };

  const brandsData = useSelector((state) => state.allBrand?.brand);
  const brandsList = brandsData?.data;

  const filteredBrands = brandsList?.filter((b) =>
    b.name.toLowerCase().includes(brandSearch.trim().toLowerCase()),
  );

  return (
    <aside className="w-full lg:w-70 bg-white rounded-l border border-slate-200/80 p-4 space-y-6 shrink-0 h-fit shadow-2xs">
      {/* 1. التصنيفات الهرمية */}
      <div className="pb-4 border-b border-slate-100">
        <button
          type="button"
          onClick={() => toggleSection("category")}
          className="flex items-center justify-between w-full font-black text-sm text-slate-900 mb-3 cursor-pointer"
        >
          <span>الأقسام والتصنيفات</span>
          {openSections.category ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {openSections.category && categories?.length > 0 && (
          <div className="space-y-1.5 text-xs">
            {/* جميع الأقسام */}
            <div
              onClick={handleResetCategories}
              className={`p-2 rounded-lg font-bold transition-colors cursor-pointer flex items-center justify-between ${
                filters?.categories?.length === 0 &&
                filters?.subcategories?.length === 0
                  ? "bg-primary/10 text-primary"
                  : "bg-slate-50 text-slate-800 hover:bg-slate-100"
              }`}
            >
              <span>جميع الأقسام</span>
              <span className="text-[10px] bg-slate-200 px-1.5 py-0.5 rounded-full text-slate-600">
                الكل
              </span>
            </div>

            {/* الأقسام الرئيسية + الأقسام الفرعية */}
            <div className="space-y-1">
              {categories.map((cat) => {
                const catId = cat._id || cat.id;
                const isExpanded = expandedCategoryId === catId;
                const isCatChecked = (filters?.categories || []).some(
                  (c) => String(c.id) === String(catId),
                );

                return (
                  <div key={catId} className="space-y-1">
                    <div
                      className={`flex items-center justify-between p-2 rounded-lg font-bold transition-colors ${
                        isExpanded || isCatChecked
                          ? "bg-primary/10 text-primary"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <label className="flex items-center gap-2 cursor-pointer flex-1 select-none">
                        <input
                          type="checkbox"
                          checked={isCatChecked}
                          onChange={(e) =>
                            handleCategoryCheck(cat, e.target.checked)
                          }
                          className="w-4 h-4 accent-primary rounded cursor-pointer"
                        />
                        <span>{cat?.name}</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => handleCategoryClick(catId)}
                        className="p-1 hover:bg-slate-200/60 rounded cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5 text-primary" />
                        ) : (
                          <ChevronLeft className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>
                    </div>

                    {/* الأقسام الفرعية للقسم المفتوح فقط */}
                    {isExpanded && (
                      <div className="pr-3 space-y-1 border-r-2 border-primary/20 mr-2 my-1">
                        {subCategoryLoading ? (
                          <div className="p-1.5 pr-3 text-[11px] text-slate-400">
                            جاري التحميل...
                          </div>
                        ) : subCategoriesList.length > 0 ? (
                          subCategoriesList.map((sub) => {
                            const subId = sub._id || sub.id;
                            const isSubChecked = (
                              filters?.subcategories || []
                            ).some((s) => String(s.id) === String(subId));

                            return (
                              <label
                                key={subId}
                                className="flex items-center gap-2 p-1.5 pr-3 text-slate-600 font-semibold hover:text-primary hover:bg-slate-50 rounded-md cursor-pointer transition-colors select-none"
                              >
                                <input
                                  type="checkbox"
                                  checked={isSubChecked}
                                  onChange={(e) =>
                                    handleSubCategoryCheck(
                                      sub,
                                      e.target.checked,
                                    )
                                  }
                                  className="w-3.5 h-3.5 accent-primary rounded cursor-pointer"
                                />
                                <span>{sub.name}</span>
                              </label>
                            );
                          })
                        ) : (
                          <div className="p-1.5 pr-3 text-[11px] text-slate-400">
                            لا توجد أقسام فرعية
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 2. الماركة */}
      <div className="pb-4 border-b border-slate-100">
        <button
          type="button"
          onClick={() => toggleSection("brand")}
          className="flex items-center justify-between w-full font-black text-sm text-slate-900 mb-3 cursor-pointer"
        >
          <span>الماركة التجارية</span>
          {openSections.brand ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {openSections.brand && (
          <div className="space-y-3">
            <div className="relative">
              <input
                type="text"
                placeholder="بحث عن ماركة..."
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pr-8 pl-3 py-1.5 text-xs font-bold focus:outline-none focus:border-primary"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>

            <div className="max-h-40 overflow-y-auto space-y-2 pr-1 no-scrollbar">
              {filteredBrands?.map((brand) => {
                const brandId = brand._id || brand.id;
                const isBrandChecked = (filters?.brands || []).some(
                  (b) => String(b.id) === String(brandId),
                );

                return (
                  <label
                    key={brandId}
                    className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-700 hover:text-slate-900 select-none"
                  >
                    <input
                      type="checkbox"
                      checked={isBrandChecked}
                      onChange={(e) =>
                        handleBrandCheck(brand, e.target.checked)
                      }
                      className="w-4 h-4 accent-primary rounded cursor-pointer"
                    />
                    <span>{brand.name}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. السعر */}
      <div className="pb-4 border-b border-slate-100">
        <button
          type="button"
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full font-black text-sm text-slate-900 mb-3 cursor-pointer"
        >
          <span>نطاق السعر (جنيه)</span>
          {openSections.price ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {openSections.price && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="من"
                min="0"
                value={priceFrom}
                onChange={(e) => setPriceFrom(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold text-center focus:outline-none focus:border-primary"
              />
              <span className="text-slate-400 font-bold text-xs">-</span>
              <input
                type="number"
                placeholder="إلى"
                min="0"
                value={priceTo}
                onChange={(e) => setPriceTo(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-bold text-center focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="button"
              onClick={handleApplyPrice}
              className="w-full bg-slate-900 text-white font-bold text-xs py-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              تطبيق السعر
            </button>
          </div>
        )}
      </div>

      {/* 4. التقييم */}
      <div>
        <button
          type="button"
          onClick={() => toggleSection("rating")}
          className="flex items-center justify-between w-full font-black text-sm text-slate-900 mb-3 cursor-pointer"
        >
          <span>التقييمات</span>
          {openSections.rating ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {openSections.rating && (
          <div className="space-y-2.5">
            {[4, 3, 2, 1].map((stars) => (
              <label
                key={stars}
                className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-700 hover:text-primary select-none"
              >
                <input
                  type="radio"
                  name="rating"
                  checked={filters?.rating === stars}
                  onChange={() => handleRatingChange(stars)}
                  className="accent-primary w-4 h-4 cursor-pointer"
                />
                <div className="flex items-center gap-1.5">
                  <span>{stars} نجوم وأكثر</span>
                  <div className="flex text-amber-400">
                    {[...Array(stars)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
