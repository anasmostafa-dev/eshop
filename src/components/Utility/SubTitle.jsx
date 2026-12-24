import { Link } from "react-router-dom";

export default function SubTitle({ title, btnTitle, path }) {
  return (
    <div className="flex justify-between items-center my-3 select-none">
      {/* عنوان القسم */}
      <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
        {title}
      </h2>

      {/* زر "شوف كله" */}
      {btnTitle && (
        <Link to={path || "#"}>
          <button className="border border-slate-300 hover:border-slate-900 bg-white text-slate-800 hover:bg-slate-50 text-xs sm:text-sm font-bold py-1.5 px-3.5 rounded-md transition-all cursor-pointer shadow-xs">
            {btnTitle}
          </button>
        </Link>
      )}
    </div>
  );
}