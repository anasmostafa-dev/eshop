/* eslint-disable react-hooks/set-state-in-effect */
import {
  createSubCategory,
  getAllSubCategory,
  getSubCategoriesStats,
  updateSubCategory,
} from "@/Redux/Actions/subCategoryAction";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const SubCategoryModalHook = ({
  isOpen,
  page,
  searchQuery,
  initialData,
  mainCategories,
  onClose,
}) => {
  const [data, setData] = useState({
    name: "",
    category: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      setData({
        name: initialData.name || "",
        category: initialData.category?._id || initialData.category || "",
      });
    } else {
      setData({
        name: "",
        category: mainCategories[0]?._id || "",
      });
    }
  }, [initialData, isOpen]);

  // for onChange name input
  const handleNameChange = (e) => {
    setData((prev) => ({ ...prev, name: e.target.value }));
  };

  // for onChange category input
  const handleMainCategoryChange = (e) => {
    setData((prev) => ({ ...prev, category: e.target.value }));
  };

  // for create subCategory
  const handleSubmit = async (e) => {
    e.preventDefault();

    // validations for inputs
    if (!data.name.trim()) {
      toast.error("اسم التصنيف مطلوب");
      return;
    }
    if (!data.category || data.category === "all") {
      toast.error("اختيار التصنيف الرئيسي مطلوب");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading(
      initialData ? "جاري حفظ التعديلات..." : "جاري إضافة التصنيف...",
    );

    try {
      if (initialData?._id) {
        // Case update category
        await dispatch(updateSubCategory(data, initialData._id));
        await Promise.all([
          dispatch(getAllSubCategory(1000, page, searchQuery)),
          dispatch(getSubCategoriesStats()),
        ]);
        toast.success("تم تعديل التصنيف بنجاح", { id: toastId });
      } else {
        // Case create category
        await dispatch(createSubCategory(data));
        await Promise.all([
          dispatch(getAllSubCategory(1000, page, searchQuery)),
          dispatch(getSubCategoriesStats()),
        ]);
        toast.success("تم إضافة التصنيف بنجاح", { id: toastId });
      }
      onClose();
    } catch (err) {
      console.error("Failed to save category:", err);
      const errorMessage = err?.response?.data?.message || err?.message;

      if (
        errorMessage?.includes("must be unique") ||
        errorMessage?.includes("E11000")
      ) {
        toast.error("اسم التصنيف الفرعي موجود بالفعل، اختر اسماً آخر", {
          id: toastId,
        });
      } else {
        toast.error(errorMessage || "حدث خطأ أثناء حفظ البيانات", {
          id: toastId,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return [
    isSubmitting,
    handleNameChange,
    handleMainCategoryChange,
    handleSubmit,
    data,
  ];
};

export default SubCategoryModalHook;
