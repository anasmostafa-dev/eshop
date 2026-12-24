/* eslint-disable react-hooks/set-state-in-effect */
import {
  createCategory,
  getAllCategory,
  updateCategory,
} from "@/Redux/Actions/categoryAction";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const CreateCategoryHook = ({
  initialData,
  isOpen,
  onClose,
  currentPage = 1,
  searchQuery = "",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dispatch = useDispatch();

  // for update name, image
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        image: initialData.image || null,
      });
      setImagePreview(initialData.image || null);
    } else {
      setFormData({ name: "", image: null });
      setImagePreview(null);
    }
  }, [initialData, isOpen]);

  // for clean memory
  useEffect(() => {
    return () => {
      if (
        imagePreview &&
        typeof imagePreview === "string" &&
        imagePreview.startsWith("blob:")
      ) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // for onChange name input
  const handleNameChange = (e) => {
    setFormData((prev) => ({ ...prev, name: e.target.value }));
  };

  // When image change save it
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // for submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error("اسم التصنيف مطلوب");
      return;
    }
    if (!formData.image) {
      toast.error("الصورة مطلوبة");
      return;
    }

    setIsSubmitting(true);

    const toastId = toast.loading(
      initialData ? "جاري حفظ التعديلات..." : "جاري إضافة التصنيف...",
    );

    const data = new FormData();
    data.append("name", formData.name.trim());

    if (formData.image instanceof File) {
      data.append("image", formData.image);
    }

    try {
      if (initialData?._id) {
        // Case update category
        await dispatch(updateCategory(data, initialData._id));
        await dispatch(getAllCategory(12, currentPage, searchQuery));
        toast.success("تم تعديل التصنيف بنجاح", { id: toastId });
      } else {
        // Case create category
        await dispatch(createCategory(data));
        await dispatch(getAllCategory(12, 1, ""));
        toast.success("تم إضافة التصنيف بنجاح", { id: toastId });
      }
      onClose();
    } catch (err) {
      console.error("Failed to save category:", err);
      toast.error("حدث خطأ أثناء حفظ البيانات", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return [
    isSubmitting,
    imagePreview,
    formData,
    handleImageChange,
    handleSubmit,
    handleNameChange,
  ];
};

export default CreateCategoryHook;
