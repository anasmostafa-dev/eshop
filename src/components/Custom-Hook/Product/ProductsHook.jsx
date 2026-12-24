import {
  deleteProduct,
  getAllProducts,
  getProductsStats,
} from "@/Redux/Actions/productAction";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const PAGE_LIMIT = 15;
const initialFilters = {
  search: "",
  category: "",
  brand: "",
  stockStatus: "all",
  minPrice: "",
  maxPrice: "",
};

const getEffectivePrice = (prod) => {
  const basePrice = Number(prod.price) || 0;
  const discountPrice = Number(prod.priceAfterDiscount);
  const hasValidDiscount =
    Number.isFinite(discountPrice) &&
    discountPrice > 0 &&
    discountPrice < basePrice;
  return hasValidDiscount ? discountPrice : basePrice;
};

const ProductsHook = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const dispatch = useDispatch();

  // Redux Selectors
  const productRes = useSelector((state) => state.allProduct.products);
  const categoryRes = useSelector((state) => state.allCategory.category);
  const brandRes = useSelector((state) => state.allBrand.brand);
  const loading = useSelector((state) => state.allProduct.loading);

  const products = Array.isArray(productRes?.data) ? productRes.data : [];
  const categories = Array.isArray(categoryRes?.data) ? categoryRes.data : [];
  const brands = Array.isArray(brandRes?.data) ? brandRes.data : [];
  const pageCount = productRes?.paginationResult?.numberOfPages || 0;

  const refreshStats = useCallback(() => {
    dispatch(getProductsStats());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getAllProducts(PAGE_LIMIT, page, filters.search));
  }, [dispatch, page, filters.search]);

  useEffect(() => {
    refreshStats();
  }, [refreshStats]);
  const resetFilters = () => setFilters(initialFilters);

  // CRUD Handlers
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (productId) => {
    try {
      const isConfirmed = window.confirm("هل أنت متأكد من حذف هذا المنتج");
      if (!isConfirmed) return;

      // Reverse page 1 if page 2 contain 1 item but deleted
      const isLastItemOnPage = products?.length === 1 && page > 1;
      const targetPage = isLastItemOnPage ? page - 1 : page;
      toast.promise(
        dispatch(deleteProduct(productId)).then(() => {
          // get all products after delete item
          dispatch(getAllProducts(PAGE_LIMIT, targetPage, filters.search));
        }),
        {
          loading: "جاري حذف المنتج...",
          success: <b>تم حذف المنتج بنجاح</b>,
          error: <b>تعذر حذف المنتج</b>,
        },
      );
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  // Filtering Logic
  const filteredProducts = products.filter((prod) => {
    if (filters.category && prod.category?._id !== filters.category)
      return false;
    if (filters.brand && prod.brand?._id !== filters.brand) return false;
    if (filters.stockStatus === "inStock" && prod.quantity <= 5) return false;
    if (
      filters.stockStatus === "lowStock" &&
      (prod.quantity > 5 || prod.quantity <= 0)
    )
      return false;
    if (filters.stockStatus === "outOfStock" && prod.quantity > 0) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchTitle = prod.title?.toLowerCase().includes(q);
      const matchSlug = prod.slug?.toLowerCase().includes(q);
      if (!matchTitle && !matchSlug) return false;
    }

    const effectivePrice = getEffectivePrice(prod);

    if (filters.minPrice !== "" && effectivePrice < Number(filters.minPrice)) {
      return false;
    }
    if (filters.maxPrice !== "" && effectivePrice > Number(filters.maxPrice)) {
      return false;
    }
    return true;
  });

  return [
    isModalOpen,
    filteredProducts,
    handleDelete,
    handleOpenEditModal,
    handleOpenAddModal,
    resetFilters,
    pageCount,
    brands,
    categories,
    loading,
    editingProduct,
    filters,
    products,
    setFilters,
    setIsModalOpen,
    refreshStats,
  ];
};

export default ProductsHook;
