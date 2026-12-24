import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import { Edit3, Trash2, Image as ImageIcon } from "lucide-react";

const BrandTable = ({ brands, loading, onEdit, onDelete }) => {
  if (loading)
    return (
      <div>
        <LoadingSpinner />
      </div>
    );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-center text-xs font-bold text-slate-700">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="p-3.5 text-center w-12">#</th>
              <th className="p-3.5 text-center">الشعار</th>
              <th className="p-3.5">اسم البراند</th>
              <th className="p-3.5 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {brands?.data?.length > 0 ? (
              brands?.data?.map((brand, index) => (
                <tr
                  key={brand._id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="p-3.5 text-center font-mono font-black text-slate-400">
                    {index + 1}
                  </td>
                  <td className="p-3.5 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200/60 p-1 shrink-0">
                      {brand.image ? (
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="max-w-full max-h-full rounded-xl"
                          loading="lazy"
                        />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </td>
                  <td className="p-3.5 font-black text-slate-900 text-xs">
                    {brand.name}
                  </td>
                  <td className="p-3.5 text-center">
                    <div className="flex items-center justify-center gap-1">
                      
                      <button
                        onClick={() => onEdit(brand)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="تعديل"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(brand._id)}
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
                  colSpan="4"
                  className="p-8 text-center text-slate-400 font-bold"
                >
                  لا توجد براندات مطابقة للبحث أو الفلترة
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrandTable;
