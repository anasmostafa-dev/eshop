import { Link } from "react-router-dom";
import { ChevronLeft, Home } from "lucide-react";

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 py-3 select-none overflow-x-auto no-scrollbar">
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-primary transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>الرئيسية</span>
      </Link>

      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-1.5 shrink-0">
          <ChevronLeft className="w-3.5 h-3.5 text-slate-400 rtl:rotate-0 ltr:rotate-180" />
          {index === items.length - 1 ? (
            <span className="text-slate-900 font-bold">{item.label}</span>
          ) : (
            <Link
              to={item.path || "#"}
              className="hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
