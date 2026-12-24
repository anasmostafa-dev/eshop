/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from "react";
import SearchResultHeader from "../Utility/SearchResultHeader";
import ProductSidebarFilters from "./ProductSidebarFilters";
import ProductCard from "./ProductCard";
import AppPagination from "../Utility/pagination";
import LoadingSpinner from "../Utility/LoadingSpinner";
import SortingProductsStringHook from "../Custom-Hook/Product/SortingProductsStringHook";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

export default function ProductsContainerPage() {
  const [searchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const brandFromUrl = searchParams.get("brand");
  const allBrands = useSelector((state) => state.allBrand?.brand?.data || []);
  const allCategories = useSelector(
    (state) => state.allCategory?.category?.data || [],
  );

  const [filters, setFilters] = useState({
    categories: categoryFromUrl ? [{ id: categoryFromUrl, name: "" }] : [],
    subcategories: [], // [{ id, name }]
    brands: brandFromUrl ? [{ id: brandFromUrl, name: "" }] : [], // [{ id, name }]
    priceFrom: "",
    priceTo: "",
    rating: null,
  });

  useEffect(() => {
    if (!categoryFromUrl) return;

    setFilters((prev) => {
      const exists = prev.categories?.some(
        (c) => String(c.id) === String(categoryFromUrl),
      );
      if (exists) return prev;

      return {
        ...prev,
        categories: [{ id: categoryFromUrl, name: "" }],
      };
    });
  }, [categoryFromUrl]);
  useEffect(() => {
    if (!brandFromUrl) return;

    setFilters((prev) => {
      const exists = prev.brands?.some(
        (b) => String(b.id) === String(brandFromUrl),
      );
      if (exists) return prev;

      return {
        ...prev,
        brands: [{ id: brandFromUrl, name: "" }],
      };
    });
  }, [brandFromUrl]);

  const [sortBy, setSortBy] = SortingProductsStringHook(filters);

  const activeFilters = useMemo(() => {
    const chips = [];

    filters.categories?.forEach((c) => {
      const matchedCatName =
        c.name ||
        allCategories.find((cat) => String(cat._id || cat.id) === String(c.id))
          ?.name ||
        "قسم محدد";

      chips.push({ id: `cat-${c.id}`, label: matchedCatName });
    });

    filters.subcategories?.forEach((sub) => {
      chips.push({ id: `sub-${sub.id}`, label: sub.name });
    });

    filters.brands?.forEach((b) => {
      const matchedBrandName =
        b.name ||
        allBrands.find(
          (brand) => String(brand._id || brand.id) === String(b.id),
        )?.name ||
        "ماركة محددة";

      chips.push({ id: `brand-${b.id}`, label: matchedBrandName });
    });

    if (filters.priceFrom !== "" || filters.priceTo !== "") {
      const fromLabel = filters.priceFrom !== "" ? filters.priceFrom : "0";
      const toLabel = filters.priceTo !== "" ? filters.priceTo : "∞";
      chips.push({ id: "price", label: `السعر: ${fromLabel} - ${toLabel}` });
    }

    if (filters.rating) {
      chips.push({ id: "rating", label: `${filters.rating} نجوم وأكثر` });
    }

    return chips;
  }, [filters, allCategories, allBrands]);

  const handleRemoveFilter = (id) => {
    if (id.startsWith("cat-")) {
      const targetId = id.replace("cat-", "");
      setFilters((prev) => ({
        ...prev,
        categories: prev.categories.filter(
          (c) => String(c.id) !== String(targetId),
        ),
      }));
    } else if (id.startsWith("sub-")) {
      const targetId = id.replace("sub-", "");
      setFilters((prev) => ({
        ...prev,
        subcategories: prev.subcategories.filter(
          (s) => String(s.id) !== String(targetId),
        ),
      }));
    } else if (id.startsWith("brand-")) {
      const targetId = id.replace("brand-", "");
      setFilters((prev) => ({
        ...prev,
        brands: prev.brands.filter((b) => String(b.id) !== String(targetId)),
      }));
    } else if (id === "price") {
      setFilters((prev) => ({ ...prev, priceFrom: "", priceTo: "" }));
    } else if (id === "rating") {
      setFilters((prev) => ({ ...prev, rating: null }));
    }
  };

  const { products, loading } = useSelector((state) => state.allProduct);
  const pageCount = products?.paginationResult?.numberOfPages || 0;
  const totalResults = products?.results || products?.data?.length || 0;

  return (
    <div className="w-full min-h-screen bg-slate-50 py-4 px-4 sm:px-8 font-sans select-none text-right">
      <div className="max-w-7xl mx-auto">
        {/* 2. هيدر نتائج البحث والترتيب */}
        <SearchResultHeader
          totalResults={totalResults}
          sortBy={sortBy}
          setSortBy={setSortBy}
          activeFilters={activeFilters}
          onRemoveFilter={handleRemoveFilter}
        />

        {/* 3. التخطيط الرئيسي: الفلاتر الجانبية + شبكة المنتجات */}
        <div className="flex flex-col lg:flex-row gap-3">
          {/* الفلاتر الجانبية */}
          <ProductSidebarFilters filters={filters} setFilters={setFilters} />

          {/* شبكة المنتجات */}
          <main className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <LoadingSpinner />
              </div>
            ) : (
              <>
                <div
                  key={sortBy}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1"
                >
                  {products?.data?.length > 0 ? (
                    products.data.map((product, index) => (
                      <div
                        key={product._id || product.id}
                        style={{ animationDelay: `${index * 30}ms` }}
                        className="animate-product-card opacity-0"
                      >
                        <ProductCard product={product} />
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-12 text-center">
                      <p className="text-sm font-bold text-slate-500">
                        لا توجد منتجات متاحة
                      </p>
                    </div>
                  )}
                </div>

                {/* Pagination في الأسفل */}
                {pageCount > 1 && (
                  <div className="mt-6">
                    <AppPagination totalPages={pageCount} />
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
