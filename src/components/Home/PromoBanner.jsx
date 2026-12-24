import { Link } from "react-router-dom";

const PromoBanner = ({
  image = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&auto=format&fit=crop",
  link = "/offers",
  alt = "عروض خاصة",
  title,
  subtitle,
  buttonText,
}) => {
  return (
    <div className="w-full my-4 select-none">
      <Link
        to={link}
        className="relative block w-full rounded-2xl overflow-hidden group border border-slate-200/60 shadow-xs hover:shadow-md transition-all duration-300"
      >
        {/* حاوية الصورة مع أبعاد مرنة حسب الشاشة */}
        <div className="relative w-full aspect-21/9 sm:aspect-25/12 md:aspect-32/7 bg-slate-100 overflow-hidden">
          <img
            src={image}
            alt={alt}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
            loading="lazy"
          />

          {/* طبقة نصوص اختيارية (تظهر فقط عند إرسال title) */}
          {title && (
            <div className="absolute inset-0 bg-linear-to-r from-slate-900/80 via-slate-900/40 to-transparent flex items-center px-6 sm:px-12">
              <div className="text-white max-w-lg space-y-2 text-right">
                <span className="inline-block bg-primary text-white text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                  عرض خاص
                </span>
                <h3 className="text-lg sm:text-2xl md:text-3xl font-black leading-tight">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-xs sm:text-sm text-slate-200 line-clamp-1">
                    {subtitle}
                  </p>
                )}
                {buttonText && (
                  <div className="pt-2">
                    <span className="inline-flex items-center bg-white text-slate-900 group-hover:bg-primary group-hover:text-white text-xs sm:text-sm font-extrabold px-4 py-2 rounded-xl transition-colors shadow-sm">
                      {buttonText}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default PromoBanner;