/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { X, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import {
  createBrand,
  getAllBrand,
  getBrandsStats,
  updateBrand,
} from "@/Redux/Actions/brandAction";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

const BrandModal = ({ isOpen, onClose, initialData, page, searchQuery }) => {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(null);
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

  if (!isOpen) return null;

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
      initialData ? "جاري حفظ التعديلات..." : "جاري إضافة البراند...",
    );

    const data = new FormData();
    data.append("name", formData.name.trim());

    if (formData.image instanceof File) {
      data.append("image", formData.image);
    }

    try {
      if (initialData?._id) {
        // Case update category
        await dispatch(updateBrand(data, initialData._id));
        await Promise.all([
          dispatch(getAllBrand(12, page, searchQuery)),
          dispatch(getBrandsStats()),
        ]);
        toast.success("تم تعديل البراند بنجاح", { id: toastId });
      } else {
        // Case create category
        await dispatch(createBrand(data));
        await Promise.all([
          dispatch(getAllBrand(12, 1, "")),
          dispatch(getBrandsStats()),
        ]);
        toast.success("تم إضافة البراند بنجاح", { id: toastId });
      }
      onClose();
    } catch (err) {
      console.error("Failed to save category:", err);
      toast.error("حدث خطأ أثناء حفظ البيانات", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-base font-black text-slate-900">
            {initialData ? "تعديل بيانات البراند" : "إضافة براند جديد"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-2">
              شعار البراند
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Brand Preview"
                    className="w-full h-full object-contain p-1"
                    loading="lazy"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-slate-300" />
                )}
              </div>
              <label className="flex-1 cursor-pointer bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-3 flex flex-col items-center justify-center gap-1 transition-colors">
                <Upload className="w-5 h-5 text-slate-500" />
                <span className="text-xs font-bold text-slate-600">
                  اختر صورة من جهازك
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              اسم البراند
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={handleNameChange}
              placeholder="مثال: Apple, Samsung, Nike"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {initialData ? "حفظ التعديلات" : "إضافة البراند"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BrandModal;
