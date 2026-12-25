import { deleteCategory, getAllCategory, getCategoriesStats } from "@/Redux/Actions/categoryAction";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const AdminMainCategoriesHook = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // قراءة رقم الصفحة من الـ URL
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const dispatch = useDispatch();

  const paginationResult = useSelector(
    (state) => state.allCategory.category?.paginationResult,
  );

  const categoriesData = useSelector(
    (state) => state.allCategory.category?.data,
  );
  const loading = useSelector((state) => state.allCategory.loading);

  const pageCount = paginationResult?.numberOfPages || 0;

  const handleOpenCreateModal = () => {
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleDelete = async (categoryId) => {
    try {
      const isConfirmed = window.confirm("هل أنت متأكد من حذف هذا التصنيف؟");
      if (!isConfirmed) return;

      const isLastItemOnPage = categoriesData?.length === 1 && page > 1;
      const targetPage = isLastItemOnPage ? page - 1 : page;
      await toast.promise(
        (async () => {
          await dispatch(deleteCategory(categoryId));
          await Promise.all([
            dispatch(getAllCategory(1000, targetPage, searchQuery)),
            dispatch(getCategoriesStats()),
          ]);
        })(),
        {
          loading: "جاري حذف التصنيف...",
          success: <b>تم حذف التصنيف بنجاح</b>,
          error: <b>تعذر حذف التصنيف</b>,
        },
      );
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };

  useEffect(() => {
    dispatch(getAllCategory(1000, page, searchQuery));
  }, [dispatch, page, searchQuery]);

  return [
    searchQuery,
    setSearchQuery,
    isModalOpen,
    selectedCategory,
    loading,
    pageCount,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleDelete,
    page,
    categoriesData,
    setIsModalOpen,
  ];
};

export default AdminMainCategoriesHook;
