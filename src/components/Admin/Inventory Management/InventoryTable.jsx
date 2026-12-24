/* eslint-disable no-useless-assignment */
import {
  Edit3,
  Trash2,
  Star,
  CheckCircle2,
  AlertTriangle,
  PackageX,
} from "lucide-react";

const InventoryTable = ({ products = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto relative">
        <table className="w-full text-right text-xs font-bold text-slate-700 min-w-[1100px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              {/* STICKY FIRST COLUMN: اسم المنتج */}
              <th className="p-3.5 sticky right-0 z-20 bg-slate-50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] min-w-[220px]">
                اسم المنتج
              </th>
              <th className="p-3.5 text-center">إجمالي المخزون</th>
              <th className="p-3.5 text-center">تكلفة الوحدة</th>
              <th className="p-3.5 text-center">المتوفر</th>
              <th className="p-3.5 text-center">عدد مرات البيع</th>
              <th className="p-3.5 text-center">الألوان المتاحة</th>
              <th className="p-3.5 text-center">التصنيف الرئيسي</th>
              <th className="p-3.5 text-center">التصنيف الفرعي</th>
              <th className="p-3.5 text-center">البراند</th>
              <th className="p-3.5 text-center">متوسط التقييم</th>
              <th className="p-3.5 text-center">الحالة</th>
              <th className="p-3.5 text-center">الإجراءات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {products.length > 0 ? (
              products.map((item) => {
                // Dynamic Status Badge Logic
                let statusBadge = null;
                if (item.status === "متوفر" || item.available > 5) {
                  statusBadge = (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      متوفر
                    </span>
                  );
                } else if (
                  item.status === "منخفض المخزون" ||
                  (item.available > 0 && item.available <= 5)
                ) {
                  statusBadge = (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold border border-amber-100">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      منخفض المخزون
                    </span>
                  );
                } else {
                  statusBadge = (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold border border-rose-100">
                      <PackageX className="w-3.5 h-3.5" />
                      نفذ
                    </span>
                  );
                }

                return (
                  <tr
                    key={item._id}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {/* STICKY COLUMN CELL */}
                    <td className="p-3.5 sticky right-0 z-10 bg-white group-hover:bg-slate-50 transition-colors shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.imageCover || "/placeholder.png"}
                          alt={item.title}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                          loading="lazy"
                        />
                        <div className="truncate max-w-40">
                          <p className="font-extrabold text-slate-900 truncate">
                            {item.title}
                          </p>
                          <span className="text-[10px] text-slate-400 font-mono">
                            #{item._id.slice(-6)}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* إجمالي المخزون */}
                    <td className="p-3.5 text-center font-mono font-bold text-slate-700">
                      {item.totalStock}
                    </td>

                    {/* تكلفة الوحدة */}
                    <td className="p-3.5 text-center font-mono font-extrabold text-slate-900">
                      {item.unitCost?.toLocaleString()} ج.م
                    </td>

                    {/* المتوفر */}
                    <td className="p-3.5 text-center font-mono font-black text-blue-600">
                      {item.available}
                    </td>

                    {/* عدد مرات البيع */}
                    <td className="p-3.5 text-center font-mono text-slate-600">
                      {item.sold || 0}
                    </td>

                    {/* الألوان المتاحة */}
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {item.colors && item.colors.length > 0 ? (
                          item.colors
                            .slice(0, 3)
                            .map((color, idx) => (
                              <span
                                key={idx}
                                className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-2xs"
                                style={{ backgroundColor: color }}
                                title={color}
                              />
                            ))
                        ) : (
                          <span className="text-slate-400 text-[10px]">-</span>
                        )}
                      </div>
                    </td>

                    {/* التصنيف الرئيسي */}
                    <td className="p-3.5 text-center text-slate-600">
                      {item.mainCategory || "-"}
                    </td>

                    {/* التصنيف الفرعي */}
                    <td className="p-3.5 text-center text-slate-500">
                      {item.subCategory || "-"}
                    </td>

                    {/* البراند */}
                    <td className="p-3.5 text-center font-bold text-slate-800">
                      {item.brand || "-"}
                    </td>

                    {/* متوسط التقييم */}
                    <td className="p-3.5 text-center">
                      <div className="inline-flex items-center gap-1 font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100/60">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {item.ratingsAverage || 0}
                      </div>
                    </td>

                    {/* الحالة */}
                    <td className="p-3.5 text-center">{statusBadge}</td>

                    {/* الإجراءات */}
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(item)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="تعديل المخزون"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(item._id)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan="12"
                  className="p-8 text-center text-slate-400 font-bold"
                >
                  لا توجد منتجات مطابقة للبحث أو الفلاتر المحددة
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTable;
