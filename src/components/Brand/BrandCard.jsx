import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const BrandCard = ({ id, name, logo }) => {
  return (
    <Link
      to={id ? `/products?brand=${id}` : "/products"}
      className="flex items-center w-full h-20 bg-white rounded-2xl overflow-hidden group border border-slate-200/60 hover:shadow-md transition-all shrink-0 select-none"
    >
      {/* جهة الشعار (اليمين: صندوق أسود) */}
      <div className="w-1/2 h-full bg-black flex items-center justify-center shrink-0">
        <img
          src={logo}
          alt={name}
          className="w-[50%] h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/120x60/000000/FFFFFF?text=Brand";
          }}
        />
      </div>

      {/* جهة اسم البراند والرابط (اليسار: صندوق رمادي فاتح) */}
      <div className="w-1/2 h-full p-3 flex flex-col justify-center text-right shrink-0">
        <h4 className="text-xs sm:text-sm font-black text-slate-800 line-clamp-1 mb-1">
          {name}
        </h4>
        <span className="text-[11px] font-bold text-blue-600 flex items-center gap-0.5 group-hover:text-blue-700 transition-colors">
          زور الستور
          <ChevronLeft className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
};

export default BrandCard;
