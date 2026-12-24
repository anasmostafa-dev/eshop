import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "آيفون 15 برو ماكس - 256 جيجا",
    orders: 212,
    revenue: "EGP 89,450",
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100&q=80",
  },
  {
    id: 2,
    name: "سماعات سوني لاسلكية WH-1000XM5",
    orders: 145,
    revenue: "EGP 42,300",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80",
  },
  {
    id: 3,
    name: "ماك بوك اير M2 - 16GB",
    orders: 98,
    revenue: "EGP 133,400",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&q=80",
  },
  {
    id: 4,
    name: "حذاء نايكي اير فورس 1",
    orders: 89,
    revenue: "EGP 24,500",
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=100&q=80",
  },
  {
    id: 5,
    name: "سامسونج جلاكسي S24 ألترا",
    orders: 75,
    revenue: "EGP 91,200",
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=100&q=80",
  },
];

const TopSellingProducts = () => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            المنتجات الأكثر مبيعاً
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            أعلى 5 منتجات تحقيقاً للإيرادات
          </p>
        </div>
        <Link
          to="/admin/products"
          className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200/60"
        >
          <span>عرض الكل</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="space-y-3">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.img}
                alt={item.name}
                className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                loading="lazy"
              />
              <div className="truncate">
                <p className="text-xs font-bold text-slate-800 truncate">
                  {item.name}
                </p>
                <p className="text-[11px] text-slate-500 font-medium">
                  {item.orders} طلب
                </p>
              </div>
            </div>
            <span className="text-xs font-black text-emerald-700 shrink-0 dir-ltr">
              {item.revenue}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSellingProducts;
