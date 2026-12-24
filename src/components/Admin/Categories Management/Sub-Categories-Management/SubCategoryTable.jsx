import { Edit3, Trash2, Layers } from "lucide-react";

const SubCategoryTable = ({ subCategories = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs font-bold text-slate-700">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="p-3.5 text-center w-12">#</th>
              <th className="p-3.5 text-center">اسم التصنيف الفرعي</th>
              <th className="p-3.5 text-center">التصنيف الرئيسي الأب</th>
              <th className="p-3.5 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subCategories.length > 0 ? (
              subCategories.map((subCat, index) => (
                <tr
                  key={subCat._id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="p-3.5 text-center font-mono font-black text-slate-400">
                    {index + 1}
                  </td>
                  <td className="p-3.5 text-center">
                    <div className="flex justify-center items-center gap-3">
                      <span className="font-black text-slate-900 text-[13px]">
                        {subCat.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-3.5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">
                      <Layers className="w-3.5 h-3.5 text-slate-500" />
                      {subCat.category?.name || "غير محدد"}
                    </span>
                  </td>
                  <td className="p-3.5 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => onEdit(subCat)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="تعديل"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(subCat._id)}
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
                  لا توجد تصنيفات فرعية مطابقة للبحث
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubCategoryTable;
