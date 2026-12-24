import { CreditCard, DollarSign } from "lucide-react";

const SalesTable = ({ salesData = [] }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-xs font-black text-slate-900">
          جدول تفاصيل المبيعات الفردية
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs font-bold text-slate-700">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
            <tr>
              <th className="p-3">رقم الطلب</th>
              <th className="p-3">التاريخ</th>
              <th className="p-3">العميل</th>
              <th className="p-3 text-center">العدد</th>
              <th className="p-3">طريقة الدفع</th>
              <th className="p-3">الإجمالي الفرعي</th>
              <th className="p-3">الخصم</th>
              <th className="p-3">صافي المبيعات</th>
              <th className="p-3 text-center">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {salesData.length === 0 ? (
              <tr>
                <td colSpan={9} className="p-6 text-center text-slate-400">
                  لا توجد بيانات مبيعات متاحة
                </td>
              </tr>
            ) : (
              salesData.map((row, index) => {
                const formattedDate = row.createdAt
                  ? new Date(row.createdAt).toISOString().slice(0, 10)
                  : row.date || "-";
                const paymentType =
                  row.paymentMethodType || row.payment || "cash";
                const itemsCount = row.itemsCount ?? row.items ?? 0;
                const subtotal = Number(row.subtotal ?? 0);
                const discount = Number(row.discount ?? 0);
                const netAmount = Number(row.netAmount ?? row.netSales ?? 0);

                return (
                  <tr
                    key={row._id || index}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-3 font-mono font-black text-slate-900">
                      {row.orderNumber || row.order}
                    </td>
                    <td className="p-3 text-slate-500 text-[11px]">
                      {formattedDate}
                    </td>
                    <td className="p-3 font-black text-slate-800">
                      {row.customerName || row.customer}
                    </td>
                    <td className="p-3 text-center">{itemsCount}</td>
                    <td className="p-3">
                      {paymentType === "card" ? (
                        <span className="inline-flex items-center gap-1 text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md text-[10px]">
                          <CreditCard className="w-3 h-3" /> بطاقة بنكية
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md text-[10px]">
                          <DollarSign className="w-3 h-3" /> نقداً
                        </span>
                      )}
                    </td>
                    <td className="p-3 font-mono">
                      {subtotal.toLocaleString("ar-EG")} ج.م
                    </td>
                    <td className="p-3 font-mono text-rose-600">
                      {discount > 0
                        ? `-${discount.toLocaleString("ar-EG")} ج.م`
                        : "0"}
                    </td>
                    <td className="p-3 font-black font-mono text-slate-900">
                      {netAmount.toLocaleString("ar-EG")} ج.م
                    </td>
                    <td className="p-3 text-center">
                      {["completed", "delivered"].includes(row.status) && (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-0.5 rounded-full font-black">
                          مكتمل
                        </span>
                      )}
                      {row.status === "cancelled" && (
                        <span className="bg-slate-100 text-slate-700 text-[10px] px-2.5 py-0.5 rounded-full font-black">
                          ملغى
                        </span>
                      )}
                      {!["completed", "delivered", "cancelled"].includes(
                        row.status,
                      ) && (
                        <span className="bg-amber-100 text-amber-800 text-[10px] px-2.5 py-0.5 rounded-full font-black">
                          {row.status || "قيد التنفيذ"}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesTable;
