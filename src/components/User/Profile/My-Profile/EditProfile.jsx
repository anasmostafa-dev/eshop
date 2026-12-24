/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { X, User, Phone, Mail, Save } from "lucide-react";

const EditProfile = ({ isOpen, onClose, userData, onSave, isLoading }) => {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(userData?.image || null);
  const [formData, setFormData] = useState({
    name: userData?.name || "",
    email: userData?.email || "",
    phone: userData?.phone || "",
  });

  useEffect(() => {
    if (isOpen && userData) {
      setImage(null);
      setImagePreview(userData.image || null);
      setFormData({
        name: userData?.name || "",
        email: userData?.email || "",
        phone: userData?.phone || "",
      });
    }
  }, [isOpen, userData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(formData, image);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 dir-rtl">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <User className="w-5 h-5 text-emerald-800" />
            <span>تعديل البيانات الشخصية</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/60 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="صورة المستخدم"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-full h-full p-4 text-slate-400" />
              )}
            </div>
            <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all">
              تغيير الصورة
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
          </div>

          {/* الاسم الكامل */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              الاسم الكامل
            </label>
            <div className="relative">
              <User className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-800 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* البريد الإلكتروني */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <Mail className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-800 focus:bg-white transition-all dir-ltr text-right font-mono"
              />
            </div>
          </div>

          {/* رقم الجوال */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
              رقم الجوال
            </label>
            <div className="relative">
              <Phone className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:border-emerald-800 focus:bg-white transition-all dir-ltr text-right font-mono"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-xs font-bold transition-all cursor-pointer shadow-md active:scale-95"
            >
              <Save size={15} />
              <span>{isLoading ? "جاري الحفظ..." : "حفظ التغييرات"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;