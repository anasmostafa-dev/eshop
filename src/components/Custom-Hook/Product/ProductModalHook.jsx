/* eslint-disable react-hooks/set-state-in-effect */
import { getAllBrand } from "@/Redux/Actions/brandAction";
import { getAllCategory } from "@/Redux/Actions/categoryAction";
import {
  createProduct,
  getAllProducts,
  getProductsStats,
  updateProduct,
} from "@/Redux/Actions/productAction";
import { getSubCategoriesOnCategory } from "@/Redux/Actions/subCategoryAction";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { productSchema } from "./Validator/productValidation";

const INITIAL_FORM_STATE = {
  title: "",
  desc: "",
  quantity: 0,
  price: 0,
  priceAfterDiscount: 0,
  category: "",
  subcategory: [],
  brand: "",
};

const AVAILABLE_COLORS = [
  { name: "أسود", value: "#000000" },
  { name: "أبيض", value: "#FFFFFF" },
  { name: "أحمر", value: "#EF4444" },
  { name: "أزرق", value: "#3B82F6" },
  { name: "أخضر", value: "#22C55E" },
  { name: "أصفر", value: "#EAB308" },
  { name: "برتقالي", value: "#F97316" },
  { name: "بنفسجي", value: "#8B5CF6" },
  { name: "وردي", value: "#EC4899" },
  { name: "بني", value: "#92400E" },
  { name: "رمادي", value: "#6B7280" },
  { name: "بيج", value: "#F5F5DC" },
  { name: "كحلي", value: "#1E3A8A" },
  { name: "نبيتي", value: "#7F1D1D" },
  { name: "زيتي", value: "#556B2F" },
  { name: "تركواز", value: "#14B8A6" },
];

const ProductModalHook = ({ initialData, isOpen, onClose }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [colors, setColors] = useState([]);
  const [images, setImages] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // For color platte
  const [showColorPicker, setShowColorPicker] = useState(false);

  const dispatch = useDispatch();
  const subCategoryState = useSelector(
    (state) => state.subCategory.subcategory,
  );

  const categoriesData = useSelector(
    (state) => state.allCategory.category?.data,
  );

  const brandsData = useSelector((state) => state.allBrand.brand?.data);

  useEffect(() => {
    if (!isOpen) return;
    if (!categoriesData?.length) {
      dispatch(getAllCategory(1000));
    }
    if (!brandsData?.length) {
      dispatch(getAllBrand(1000));
    }
  }, [isOpen, categoriesData?.length, brandsData?.length, dispatch]);

  useEffect(() => {
    if (!isOpen || !formData.category) return;
    dispatch(getSubCategoriesOnCategory(formData.category));
  }, [isOpen, formData.category, dispatch]);

  const subcategoriesList = subCategoryState?.data || [];

  // Add color
  const handleToggleColor = (colorValue) => {
    if (colors.includes(colorValue)) {
      setColors(colors.filter((c) => c !== colorValue));
    } else {
      setColors([...colors, colorValue]);
    }
  };

  const getColorName = (hex) => {
    const found = AVAILABLE_COLORS.find(
      (c) => c.value.toLowerCase() === hex.toLowerCase(),
    );
    return found ? found.name : hex;
  };

  // إعادة ضبط النموذج عند فتح/إغلاق المودال أو تغير البيانات
  useEffect(() => {
    if (isOpen && initialData) {
      setFormData({
        title: initialData.title || "",
        desc: initialData.desc || "",
        quantity: initialData.quantity || 0,
        price: initialData.price || 0,
        priceAfterDiscount: initialData.priceAfterDiscount || 0,
        category: initialData.category?._id || "",
        subcategory: Array.isArray(initialData.subcategory)
          ? initialData.subcategory.map((sub) =>
              typeof sub === "object" ? sub._id : sub,
            )
          : initialData.subcategory
            ? [initialData.subcategory]
            : [],
        brand: initialData.brand?._id || "",
      });

      // إعداد الألوان
      if (Array.isArray(initialData.colors)) {
        setColors(initialData.colors);
      } else if (typeof initialData.colors === "string" && initialData.colors) {
        setColors(initialData.colors.split(",").map((c) => c.trim()));
      } else {
        setColors([]);
      }

      // إعداد الصور
      const existingImages = [];

      if (initialData.coverImage) {
        existingImages.push({
          preview:
            typeof initialData.coverImage === "string"
              ? initialData.coverImage
              : initialData.coverImage.preview,
          isExisting: true,
        });
      }

      if (Array.isArray(initialData.images) && initialData.images.length > 0) {
        initialData.images.forEach((img) => {
          const imgUrl = typeof img === "string" ? img : img.preview;
          if (imgUrl !== initialData.coverImage) {
            existingImages.push({
              preview: imgUrl,
              isExisting: true,
            });
          }
        });
      }

      setImages(existingImages);
    } else if (isOpen) {
      setFormData(INITIAL_FORM_STATE);
      setColors([]);
      setImages([]);
    }
  }, [initialData, isOpen]);

  // إدارة تغيير الإدخالات النصية
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "category" ? { subcategory: [] } : {}),
    }));
  };

  const handleSubcategoryToggle = (subId) => {
    setFormData((prev) => {
      const currentSubs = prev.subcategory || [];
      const isSelected = currentSubs.includes(subId);

      return {
        ...prev,
        subcategory: isSelected
          ? currentSubs.filter((id) => id !== subId)
          : [...currentSubs, subId],
      };
    });
  };

  // حذف لون
  const handleRemoveColor = (colorToRemove) => {
    setColors((prev) => prev.filter((c) => c !== colorToRemove));
  };

  // رفع الصور مع تنظيف ذاكرة المتصفح
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    if (images.length + files.length > 6) {
      toast.error("يمكنك رفع 6 صور كحد أقصى للمنتج");
      e.target.value = "";
      return;
    }

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      isExisting: false,
    }));

    setImages((prev) => [...prev, ...newImages]);
    e.target.value = "";
  };

  // حذف صورة مع تنظيف الـ Blob URL لمنع تسريب الذاكرة
  const handleRemoveImage = useCallback((indexToRemove) => {
    setImages((prev) => {
      const target = prev[indexToRemove];
      if (target && !target.isExisting && target.preview) {
        URL.revokeObjectURL(target.preview);
      }
      return prev.filter((_, index) => index !== indexToRemove);
    });
  }, []);

  // save values of inputs
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationData = {
      ...formData,
      images,
    };

    const validationResult = productSchema.safeParse(validationData);

    if (!validationResult.success) {
      const firstError =
        validationResult.error.issues[0]?.message ||
        "البيانات المدخلة غير صحيحة";
      return toast.error(firstError);
    }

    setIsSubmitting(true);

    const toastId = toast.loading(
      initialData ? "جاري حفظ التعديلات..." : "جاري إضافة المنتج...",
    );

    try {
      const dataPayload = new FormData();

      // append inputs to dataPayload
      Object.keys(formData).forEach((key) => {
        if (key === "subcategory") {
          const normalizedSubs = Array.isArray(formData.subcategory)
            ? formData.subcategory
            : formData.subcategory
              ? [formData.subcategory]
              : [];

          normalizedSubs.forEach((subId) => {
            dataPayload.append("subcategory[]", subId);
          });
        } else if (formData[key] !== "" && formData[key] !== null) {
          dataPayload.append(key, formData[key]);
        }
      });

      // append colors
      colors.forEach((color) => dataPayload.append("colors", color));

      // append images safely

      images.forEach((img, index) => {
        if (img.isExisting) {
          if (index === 0) {
            dataPayload.append("coverImage", img.preview);
          } else {
            dataPayload.append("images", img.preview);
          }
        } else if (img.file) {
          if (index === 0) {
            dataPayload.append("coverImage", img.file);
          } else {
            dataPayload.append("images", img.file);
          }
        }
      });

      if (initialData?._id) {
        await dispatch(updateProduct(dataPayload, initialData._id));
      } else {
        await dispatch(createProduct(dataPayload));
      }

      await Promise.all([
        dispatch(getAllProducts()),
        dispatch(getProductsStats()),
      ]);

      toast.success(
        initialData ? "تم تعديل المنتج بنجاح" : "تم إضافة المنتج بنجاح",
        { id: toastId },
      );
      onClose();
    } catch (err) {
      console.error("Product submission failed:", err);
      const errorMessage =
        err?.response?.data?.message ||
        err?.message ||
        "حدث خطأ أثناء حفظ البيانات";

      toast.error(errorMessage, { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return [
    isSubmitting,
    showColorPicker,
    setShowColorPicker,
    categoriesData,
    subcategoriesList,
    brandsData,
    handleToggleColor,
    getColorName,
    handleInputChange,
    handleSubcategoryToggle,
    handleRemoveColor,
    handleImageChange,
    handleRemoveImage,
    handleSubmit,
    formData,
    colors,
    AVAILABLE_COLORS,
    images,
  ];
};

export default ProductModalHook;
