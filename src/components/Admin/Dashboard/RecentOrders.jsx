import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const orders = [
  { id: "#10293", customer: "أحمد محمد محمود", total: "EGP 1,200", method: "فيزا **** 4242", status: "تم التسليم", statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { id: "#10292", customer: "سارة علي السيد", total: "EGP 850", method: "الدفع عند الاستلام", status: "قيد الشحن", statusClass: "bg-blue-50 text-blue-700 border-blue-200" },
  { id: "#10291", customer: "مصطفى حسن", total: "EGP 2,300", method: "ماستركارد **** 8888", status: "قيد المعالجة", statusClass: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "#10290", customer: "يوسف أحمد", total: "EGP 650", method: "الدفع عند الاستلام", status: "معلق", statusClass: "bg-slate-100 text-slate-600 border-slate-200" },
  { id: "#10289", customer: "عمر خالد", total: "EGP 3,100", method: "فيزا **** 4242", status: "تم التسليم", statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200" },
];

const RecentOrders = () => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">أحدث الطلبات</h3>
          <p className="text-[11px] text-slate-500 font-medium">آخر المعاملات والطلبات الواردة للمتجر</p>
        </div>
        <Link
          to="/admin/orders"
          className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200/60"
        >
          <span>عرض جميع الطلبات</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-bold bg-slate-50/50">
              <th className="py-2.5 px-3 rounded-r-lg">رقم الطلب</th>
              <th className="py-2.5 px-3">العميل</th>
              <th className="py-2.5 px-3">الإجمالي</th>
              <th className="py-2.5 px-3">طريقة الدفع</th>
              <th className="py-2.5 px-3">الحالة</th>
              <th className="py-2.5 px-3 rounded-l-lg">التاريخ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {orders.map((ord) => (
              <tr key={ord.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-3 font-mono text-emerald-600 font-bold">{ord.id}</td>
                <td className="py-3 px-3 text-slate-800 font-bold">{ord.customer}</td>
                <td className="py-3 px-3 text-slate-900 font-bold dir-ltr">{ord.total}</td>
                <td className="py-3 px-3 text-slate-500">{ord.method}</td>
                <td className="py-3 px-3">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black border ${ord.statusClass}`}>
                    {ord.status}
                  </span>
                </td>
                <td className="py-3 px-3 text-slate-400 text-[11px]">{ord.date || "اليوم"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;