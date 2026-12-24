import { Edit3, Trash2, Ticket, CheckCircle2, AlertCircle } from "lucide-react";

const CouponTable = ({ coupons = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs font-bold text-slate-700">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="p-3.5 text-center w-12">#</th>
              <th className="p-3.5">كود الكوبون</th>
              <th className="p-3.5 text-center">تاريخ الإنشاء</th>
              <th className="p-3.5 text-center">تاريخ الإنتهاء</th>
              <th className="p-3.5 text-center">قيمة الخصم</th>
              <th className="p-3.5 text-center">الحالة</th>
              <th className="p-3.5 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {coupons.length > 0 ? (
              coupons.map((coupon, index) => {
                const isExpired = new Date(coupon.expire) < new Date();

                return (
                  <tr
                    key={coupon._id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="p-3.5 text-center font-mono font-black text-slate-400">
                      {index + 1}
                    </td>
                    <td className="p-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                          <Ticket className="w-4 h-4" />
                        </div>
                        <span className="font-mono font-black text-slate-900 tracking-wider text-xs bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/60">
                          {coupon.name}
                        </span>
                      </div>
                    </td>
                    <td className="p-3.5 text-center font-mono text-slate-500 dir-ltr">
                      {new Date(coupon.createdAt).toLocaleDateString("ar-EG")}
                    </td>
                    <td className="p-3.5 text-center font-mono text-slate-500 dir-ltr">
                      {new Date(coupon.expire).toLocaleDateString("ar-EG")}
                    </td>
                    <td className="p-3.5 text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-xl bg-purple-50 text-purple-700 font-mono font-black border border-purple-100">
                        %{coupon.discount}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      {!isExpired ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          نشط
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold border border-rose-100">
                          <AlertCircle className="w-3.5 h-3.5" />
                          منتهي
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => onEdit(coupon)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="تعديل"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(coupon._id)}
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
                  colSpan="7"
                  className="p-8 text-center text-slate-400 font-bold"
                >
                  لا توجد كوبونات مطابقة لفلاتر البحث
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CouponTable;
