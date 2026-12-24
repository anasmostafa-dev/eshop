/* eslint-disable react-hooks/preserve-manual-memoization */
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getAllCategory } from "@/Redux/Actions/categoryAction";
import {
  deleteSubCategory,
  getAllSubCategory,
  getSubCategoriesStats,
} from "@/Redux/Actions/subCategoryAction";

const PAGE_LIMIT = 12;

const SubCategoriesHook = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedMainCategory, setSelectedMainCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const dispatch = useDispatch();

  const subCategoryRes = useSelector((state) => state.subCategory.subcategory);
  const categoryRes = useSelector((state) => state.allCategory.category);
  const loading = useSelector((state) => state.subCategory.loading);

  const subCategoriesData = useMemo(
    () => (Array.isArray(subCategoryRes?.data) ? subCategoryRes.data : []),
    [subCategoryRes?.data],
  );
  const categoriesData = useMemo(
    () => (Array.isArray(categoryRes?.data) ? categoryRes.data : []),
    [categoryRes?.data],
  );
  const pageCount = subCategoryRes?.paginationResult?.numberOfPages || 0;

  // 1. جلب التصنيفات الرئيسية مرة واحدة عند تحميل الكومبوننت
  useEffect(() => {
    dispatch(getAllCategory(1000, page));
  }, [dispatch, page]);

  // 2. Debounce للبحث
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 3. إعادة الصفحة إلى 1 عند تغير البحث أو التصنيف الرئيسي المختار
  useEffect(() => {
    if (page > 1) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set("page", "1");
      setSearchParams(nextParams, { replace: true });
    }
  }, [debouncedSearch, selectedMainCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  // 4. جلب التصنيفات الفرعية
  useEffect(() => {
    dispatch(getAllSubCategory(PAGE_LIMIT, page, debouncedSearch));
  }, [dispatch, page, debouncedSearch]);

  // 5. فلترة محلية حسب التصنيف الرئيسي المختار
  const filteredSubCategories = useMemo(() => {
    return subCategoriesData.filter((sub) => {
      if (selectedMainCategory === "all") return true;

      const subCategoryId =
        typeof sub.category === "object" ? sub.category?._id : sub.category;

      return subCategoryId === selectedMainCategory;
    });
  }, [subCategoriesData, selectedMainCategory]);

  const handleOpenCreateModal = () => {
    setSelectedSubCategory(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (subCategory) => {
    setSelectedSubCategory(subCategory);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSubCategory(null);
  };

  const handleDelete = async (subCategoryId) => {
    if (!subCategoryId) return;

    try {
      const isConfirmed = window.confirm(
        "هل أنت متأكد من حذف هذا التصنيف الفرعي؟",
      );
      if (!isConfirmed) return;

      const isLastItemOnPage = subCategoriesData.length === 1 && page > 1;
      const targetPage = isLastItemOnPage ? page - 1 : page;

      await toast.promise(
        (async () => {
          const res = await dispatch(deleteSubCategory(subCategoryId));
          if (res?.ok === false) {
            throw new Error(res?.error?.message || "تعذر حذف التصنيف");
          }
          await Promise.all([
            dispatch(
              getAllSubCategory(PAGE_LIMIT, targetPage, debouncedSearch),
            ),
            dispatch(getSubCategoriesStats()),
          ]);
        })(),
        {
          loading: "جاري حذف التصنيف...",
          success: <b>تم حذف التصنيف الفرعي بنجاح</b>,
          error: (err) => <b>{err?.message || "تعذر حذف التصنيف"}</b>,
        },
      );
    } catch (error) {
      console.error("Failed to delete subCategory:", error);
    }
  };

  return [
    searchQuery,
    setSearchQuery,
    selectedMainCategory,
    setSelectedMainCategory,
    isModalOpen,
    selectedSubCategory,
    loading,
    categoriesData,
    pageCount,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseModal,
    handleDelete,
    filteredSubCategories,
    page,
  ];
};

export default SubCategoriesHook;
