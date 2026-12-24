import { Link } from "react-router-dom";
import { MapPin, ArrowUpRight } from "lucide-react";

const cities = [
  { name: "القاهرة", orders: 1245, percentage: 85, color: "bg-emerald-500" },
  { name: "الجيزة", orders: 842, percentage: 60, color: "bg-blue-500" },
  { name: "الإسكندرية", orders: 623, percentage: 45, color: "bg-purple-500" },
  { name: "الشرقية (العاشر من رمضان)", orders: 524, percentage: 38, color: "bg-amber-500" },
  { name: "المنصورة", orders: 412, percentage: 28, color: "bg-slate-400" },
];

const TopCitiesByOrders = () => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">أعلى المدن طلباً</h3>
          <p className="text-[11px] text-slate-500 font-medium">التوزيع الجغرافي للطلبات المكتملة</p>
        </div>
        <Link
          to="/admin/reports"
          className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
        >
          <span>التفاصيل</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-4">
        {cities.map((city, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <div className="flex items-center gap-1.5 text-slate-800">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{city.name}</span>
              </div>
              <span className="text-slate-500 font-mono">{city.orders} طلب</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full ${city.color} rounded-full transition-all duration-500`} style={{ width: `${city.percentage}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopCitiesByOrders;