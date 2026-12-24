import { Link } from "react-router-dom";

const banners = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800",
    title: "تخفيضات الكاميرات والإلكترونيات",
    subtitle: "خصم يصل إلى 40%",
    link: "/products?category=6aaedde0581e435c6e15b29d",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
    title: "تشكيلة الأزياء الجديدة",
    subtitle: "أحدث الموديلات لهذا الموسم",
    link: "/products?category=6aaede2b581e435c6e15b29e",
  },
];

export default function BannerGrid() {
  return (
    <section className="w-full my-8 font-sans select-none">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banners.map((banner) => (
          <Link
            key={banner.id}
            to={banner.link}
            className="relative block w-full aspect-[21/9] sm:aspect-[24/9] rounded-2xl overflow-hidden group border border-slate-200/60 shadow-xs hover:shadow-md transition-all"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent flex flex-col justify-end p-5 text-right text-white">
              <span className="text-xs font-bold text-amber-400 mb-1">
                {banner.subtitle}
              </span>
              <h3 className="text-lg sm:text-xl font-black">{banner.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
