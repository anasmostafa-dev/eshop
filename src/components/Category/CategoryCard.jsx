import { Link } from "react-router-dom";

const CategoryCard = ({ id, img, title }) => {
  return (
    <Link
      to={id ? `/products?category=${id}` : "/products"}
      className="shrink-0 group flex flex-col items-center text-center cursor-pointer select-none my-2 transition-transform duration-300"
    >
      {/* حاوية الصورة الدائرية مع بوردر ناعم وظل عند الـ Hover */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-100/80 border border-slate-200/70 p-1 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:border-primary group-hover:shadow-md overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover rounded-full"
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://placehold.co/100x100?text=Category";
          }}
        />
      </div>

      {/* اسم القسم أسفل الكارت */}
      <span className="mt-2 text-xs sm:text-sm font-bold text-slate-700 group-hover:text-primary transition-colors line-clamp-1 max-w-[90px] sm:max-w-[110px]">
        {title}
      </span>
    </Link>
  );
};

export default CategoryCard;
