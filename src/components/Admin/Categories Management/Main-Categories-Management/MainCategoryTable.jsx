import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import { Edit3, Trash2, Image as ImageIcon, Calendar } from "lucide-react";
import { useSelector } from "react-redux";

const MainCategoryTable = ({ onEdit, onDelete }) => {
  const categories = useSelector((state) => state.allCategory.category?.data);
  const loading = useSelector((state) => state.allCategory.loading);

  if (loading)
    return (
      <div>
        <LoadingSpinner />
      </div>
    );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs font-bold text-slate-700">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="p-3.5 text-center w-12">#</th>
              <th className="p-3.5 text-center">التصنيف الرئيسي</th>
              <th className="p-3.5 text-center">تاريخ الإضافة</th>
              <th className="p-3.5 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories?.length > 0 ? (
              categories.map((cat, index) => (
                <tr
                  key={cat._id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="p-3.5 text-center font-mono font-black text-slate-400">
                    {index + 1}
                  </td>
                  <td className="p-3.5 align-middle text-center">
                    <div className="inline-flex items-center justify-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200/60 overflow-hidden flex items-center justify-center shrink-0">
                        {cat.image ? (
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-black text-slate-900 text-xs">
                          {cat.name}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="p-3.5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold dir-rtl">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {cat.createdAt
                        ? new Date(cat.createdAt).toLocaleDateString("ar-EG", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "غير محدد"}
                    </span>
                  </td>
                  <td className="p-3.5 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onEdit(cat)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="تعديل"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(cat._id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-8 text-center text-slate-400 font-bold"
                >
                  لا توجد تصنيفات رئيسية مطابقة للبحث
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MainCategoryTable;
