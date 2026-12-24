import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import KpiInventory from "./KpiInventory";
import InventoryFilterHeader from "./InventoryFilterHeader";
import InventoryTable from "./InventoryTable";
import FilterModal from "./FilterModal";
import InventoryModal from "./InventoryModal";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import {
  getAllProducts,
  updateProduct,
  deleteProduct,
  getInventoryStats,
} from "@/Redux/Actions/productAction";
import { getAllCategory } from "@/Redux/Actions/categoryAction";
import { getAllSubCategory } from "@/Redux/Actions/subCategoryAction";
import { getAllBrand } from "@/Redux/Actions/brandAction";

const initialFilters = {
  searchQuery: "",
  stockStatus: "all",
  quantityRange: "all",
  minQty: "",
  maxQty: "",
  mainCategory: "all",
  subCategory: "all",
  brand: "all",
  sortBy: "qty_desc",
};

const Inventory = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const dispatch = useDispatch();

  const productRes = useSelector((state) => state.allProduct.products);
  const loading = useSelector((state) => state.allProduct.loading);
  const categoryRes = useSelector((state) => state.allCategory.category);
  const subCategoryRes = useSelector((state) => state.subCategory.subcategory);
  const brandRes = useSelector((state) => state.allBrand.brand);

  useEffect(() => {
    dispatch(getAllProducts(1000, 1));
    dispatch(getAllCategory(1000, 1));
    dispatch(getAllSubCategory(1000, 1));
    dispatch(getAllBrand(1000, 1));
  }, [dispatch]);

  const categories = Array.isArray(categoryRes?.data) ? categoryRes.data : [];
  const subCategories = Array.isArray(subCategoryRes?.data)
    ? subCategoryRes.data
    : [];
  const brands = Array.isArray(brandRes?.data) ? brandRes.data : [];

  const products = useMemo(() => {
    const items = Array.isArray(productRes?.data) ? productRes.data : [];
    return items.map((product) => {
      const available = Number(product.quantity || 0);
      const sold = Number(product.sold || 0);
      const basePrice = Number(product.price) || 0;
      const discountPrice = Number(product.priceAfterDiscount);
      const hasValidDiscount =
        Number.isFinite(discountPrice) &&
        discountPrice > 0 &&
        discountPrice < basePrice;

      const unitCost = hasValidDiscount ? discountPrice : basePrice;
      return {
        _id: product._id,
        title: product.title,
        imageCover: product.coverImage,
        totalStock: available,
        available,
        unitCost,
        sold,
        colors: product.colors || [],
        mainCategory: product.category?.name || "-",
        subCategoryNames: Array.isArray(product.subcategory)
          ? product.subcategory.map((item) => item?.name).filter(Boolean)
          : product.subcategory?.name
            ? [product.subcategory.name]
            : [],
        subCategory: Array.isArray(product.subcategory)
          ? product.subcategory
              .map((item) => item?.name)
              .filter(Boolean)
              .join("، ")
          : product.subcategory?.name || "-",
        brand: product.brand?.name || "-",
        ratingsAverage: product.ratingsAvg || 0,
        status:
          available === 0 ? "نفذ" : available <= 5 ? "منخفض المخزون" : "متوفر",
      };
    });
  }, [productRes]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  // KPIs Calculations
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const lowStockProducts = products.filter(
      (p) => p.available > 0 && p.available <= 5,
    ).length;
    const outOfStockProducts = products.filter((p) => p.available === 0).length;
    const availableUnits = products.reduce((sum, p) => sum + p.available, 0);
    const totalSoldUnits = products.reduce((sum, p) => sum + p.sold, 0);
    const inventoryValue = products.reduce(
      (sum, p) => sum + p.available * p.unitCost,
      0,
    );

    return {
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      availableUnits,
      totalSoldUnits,
      inventoryValue,
    };
  }, [products]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // 1. Search Query
        const matchesSearch = p.title
          .toLowerCase()
          .includes(filters.searchQuery.toLowerCase().trim());

        // 2. Stock Status
        let matchesStatus = true;
        if (filters.stockStatus === "available")
          matchesStatus = p.available > 5;
        if (filters.stockStatus === "low_stock")
          matchesStatus = p.available > 0 && p.available <= 5;
        if (filters.stockStatus === "out_of_stock")
          matchesStatus = p.available === 0;

        // 3. Quantity Range
        let matchesQty = true;
        if (filters.quantityRange === "1_5")
          matchesQty = p.available >= 1 && p.available <= 5;
        if (filters.quantityRange === "6_20")
          matchesQty = p.available >= 6 && p.available <= 20;
        if (filters.quantityRange === "21_50")
          matchesQty = p.available >= 21 && p.available <= 50;
        if (filters.quantityRange === "custom") {
          if (filters.minQty !== "")
            matchesQty = p.available >= Number(filters.minQty);
          if (filters.maxQty !== "")
            matchesQty = matchesQty && p.available <= Number(filters.maxQty);
        }

        // 4. Categories & Brand
        let matchesMainCat =
          filters.mainCategory === "all" ||
          p.mainCategory === filters.mainCategory;
        let matchesSubCat =
          filters.subCategory === "all" ||
          p.subCategoryNames?.includes(filters.subCategory);
        let matchesBrand = filters.brand === "all" || p.brand === filters.brand;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesQty &&
          matchesMainCat &&
          matchesSubCat &&
          matchesBrand
        );
      })
      .sort((a, b) => {
        if (filters.sortBy === "qty_desc") return b.available - a.available;
        if (filters.sortBy === "qty_asc") return a.available - b.available;
        if (filters.sortBy === "sales_desc")
          return (b.sold || 0) - (a.sold || 0);
        if (filters.sortBy === "sales_asc")
          return (a.sold || 0) - (b.sold || 0);
        return 0;
      });
  }, [products, filters]);

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المنتج من المخزون؟")) return;
    await toast.promise(
      (async () => {
        await dispatch(deleteProduct(id));
        await Promise.all([
          dispatch(getAllProducts(1000, 1)),
          dispatch(getInventoryStats()),
        ]);
      })(),
      {
        loading: "جاري حذف المنتج...",
        success: "تم حذف المنتج بنجاح",
        error: "تعذر حذف المنتج",
      },
    );
  };

  const handleSaveProduct = async (updatedProduct) => {
    await toast.promise(
      (async () => {
        await dispatch(
          updateProduct(
            {
              quantity: Number(updatedProduct.available),
              price: Number(updatedProduct.unitCost),
            },
            updatedProduct._id,
          ),
        );
        await Promise.all([
          dispatch(getAllProducts(1000, 1)),
          dispatch(getInventoryStats()),
        ]);
      })(),
      {
        loading: "جاري تحديث المخزون...",
        success: "تم تحديث المخزون بنجاح",
        error: "تعذر تحديث المخزون",
      },
    );
  };

  return (
    <div className="min-h-screen">
      <div className="mb-6">
        <h1 className="text-xl font-black text-slate-900">
          إدارة المخزون المنتجات
        </h1>
        <p className="text-xs font-bold text-slate-400 mt-1">
          متابعة كميات المخزون وتحديد المنتجات المنخفضة والنفذة وتحديث التكلفة
          والمبيعات
        </p>
      </div>

      <KpiInventory stats={stats} />

      <InventoryFilterHeader
        filters={filters}
        onFilterChange={handleFilterChange}
        onOpenFilterModal={() => setIsFilterModalOpen(true)}
        categories={categories}
      />
      {loading ? (
        <LoadingSpinner />
      ) : (
        <InventoryTable
          products={filteredProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        categories={categories}
        subCategories={subCategories}
        brands={brands}
      />

      {/* Edit Inventory Modal */}
      <InventoryModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveProduct}
        initialData={selectedProduct}
      />
    </div>
  );
};

export default Inventory;
