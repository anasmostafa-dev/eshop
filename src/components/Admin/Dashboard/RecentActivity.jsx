import { Link } from "react-router-dom";
import { Package, ShoppingBag, Trash2, ShieldAlert, PlusCircle, ArrowUpRight } from "lucide-react";

const activities = [
  { id: 1, user: "أنس مصطفى", action: "تحديث منتج", target: "آيفون 15 برو ماكس", time: "10:42 ص", icon: Package, color: "text-blue-600 bg-blue-50 border-blue-100" },
  { id: 2, user: "محمد علي", action: "تغيير حالة الطلب #10293 إلى", target: "تم التسليم", time: "09:31 ص", icon: ShoppingBag, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
  { id: 3, user: "أنس مصطفى", action: "حذف كارت الخصم", target: "SUMMER20", time: "09:17 ص", icon: Trash2, color: "text-rose-600 bg-rose-50 border-rose-100" },
  { id: 4, user: "النظام", action: "محاولة دخول فاشلة للمستخدم", target: "admin@test.com", time: "09:05 ص", icon: ShieldAlert, color: "text-amber-600 bg-amber-50 border-amber-100" },
  { id: 5, user: "أنس مصطفى", action: "إضافة منتج جديد", target: "سامسونج جلاكسي S24", time: "08:50 ص", icon: PlusCircle, color: "text-purple-600 bg-purple-50 border-purple-100" },
];

const RecentActivity = () => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">سجل النشاطات (System Audit)</h3>
          <p className="text-[11px] text-slate-500 font-medium">التدقيق الأمني وحركات المشرفين بالنظام</p>
        </div>
        <Link
          to="/admin/logs"
          className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
        >
          <span>السجلات</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {activities.map((act) => {
          const ActIcon = act.icon;
          return (
            <div key={act.id} className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <div className={`p-2 rounded-xl border ${act.color} shrink-0`}>
                  <ActIcon className="w-4 h-4" />
                </div>
                <div className="truncate text-xs">
                  <span className="font-bold text-slate-800">{act.user} </span>
                  <span className="text-slate-500">{act.action} </span>
                  <span className="font-bold text-emerald-700">{act.target}</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 shrink-0">{act.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;