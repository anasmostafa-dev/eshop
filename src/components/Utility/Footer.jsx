import { Link } from "react-router-dom";
import { Phone, Mail, HelpCircle } from "lucide-react";

const footerSections = [
  {
    title: "الإلكترونيات",
    links: [
      { name: "الهواتف المتحركة", path: "/category/mobile" },
      { name: "أجهزة التابليت", path: "/category/tablets" },
      { name: "أجهزة الكمبيوتر المحمولة", path: "/category/laptops" },
      { name: "الأجهزة المنزلية", path: "/category/appliances" },
      { name: "الكاميرات والصور وتسجيل الفيديو", path: "/category/cameras" },
      { name: "التلفزيونات", path: "/category/tv" },
      { name: "سماعات الرأس", path: "/category/audio" },
      { name: "ألعاب الفيديو", path: "/category/gaming" },
    ],
  },
  {
    title: "الأزياء",
    links: [
      { name: "أزياء نسائية", path: "/category/women-fashion" },
      { name: "أزياء رجالية", path: "/category/men-fashion" },
      { name: "أزياء البنات", path: "/category/girls-fashion" },
      { name: "أزياء الأولاد", path: "/category/boys-fashion" },
      { name: "ساعات يد للرجال", path: "/category/men-watches" },
      { name: "ساعات يد للنساء", path: "/category/women-watches" },
      { name: "النظارات", path: "/category/eyewear" },
      { name: "الأمتعة والحقائب", path: "/category/bags" },
    ],
  },
  {
    title: "المطبخ والأجهزة المنزلية",
    links: [
      { name: "المطبخ وأدوات الطعام", path: "/category/kitchen" },
      { name: "مستلزمات السرير", path: "/category/bedding" },
      { name: "مستلزمات الحمام", path: "/category/bath" },
      { name: "ديكورات المنازل", path: "/category/decor" },
      { name: "الأجهزة المنزلية", path: "/category/home-appliances" },
      { name: "الأدوات وتحسين المنزل", path: "/category/tools" },
      { name: "مستلزمات الحدائق", path: "/category/garden" },
      { name: "تخزين وتنظيم منزلي", path: "/category/storage" },
    ],
  },
  {
    title: "الجمال",
    links: [
      { name: "العطور النسائية", path: "/category/women-perfumes" },
      { name: "عطور الرجال", path: "/category/men-perfumes" },
      { name: "المكياج", path: "/category/makeup" },
      { name: "العناية بالشعر", path: "/category/haircare" },
      { name: "العناية بالبشرة", path: "/category/skincare" },
      { name: "العناية الشخصية", path: "/category/personal-care" },
      { name: "الأدوات والإكسسوارات", path: "/category/beauty-tools" },
    ],
  },
  {
    title: "الأطفال، البيبي والألعاب",
    links: [
      { name: "عربات الأطفال وإكسسواراتها", path: "/category/strollers" },
      { name: "مقاعد السيارات", path: "/category/car-seats" },
      { name: "ملابس الأطفال", path: "/category/baby-clothing" },
      { name: "مستلزمات الإرضاع والإطعام", path: "/category/feeding" },
      { name: "الاستحمام والعناية بالبشرة", path: "/category/baby-care" },
      { name: "الحفاضات", path: "/category/diapers" },
      { name: "ألعاب الأطفال", path: "/category/toys" },
    ],
  },
  {
    title: "أفضل الماركات",
    links: [
      { name: "أبل", path: "/brand/apple" },
      { name: "سامسونج", path: "/brand/samsung" },
      { name: "نايك", path: "/brand/nike" },
      { name: "راي بان", path: "/brand/rayban" },
      { name: "تيفال", path: "/brand/tefal" },
      { name: "ستارفيل", path: "/brand/starville" },
      { name: "شيكو", path: "/brand/chicco" },
      { name: "تورنيدو", path: "/brand/tornado" },
    ],
  },
  {
    title: "شوف أكثر",
    links: [
      { name: "دليل الماركات", path: "/brands" },
      { name: "العودة إلى المدرسة", path: "/back-to-school" },
      { name: "إي شوب مصر", path: "/about" },
      { name: "إي شوب السعودية", path: "/sa" },
      { name: "إي شوب الإمارات", path: "/ae" },
      { name: "وظائف إي شوب", path: "/careers" },
      { name: "سياسة الخصوصية", path: "/privacy" },
      { name: "شروط الاستخدام", path: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 font-sans select-none text-right">
      {/* 1. شريط التواصل والدعم العلوي */}
      <div className="bg-slate-100/90 border-b border-slate-200/80 py-5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* عنوان المساعدة */}
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 mb-0.5">
              نحن دائماً جاهزون لمساعدتك
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              تواصل معنا من خلال أي من قنوات الدعم التالية:
            </p>
          </div>

          {/* وسائل التواصل السريع */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <a
              href="#"
              className="flex items-center gap-2.5 text-slate-700 hover:text-primary transition-colors group"
            >
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-2xs border border-slate-200 group-hover:border-primary transition-colors">
                <HelpCircle className="w-4 h-4 text-slate-600 group-hover:text-primary" />
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-400 font-bold">
                  مركز المساعدة
                </span>
                <span className="text-xs font-black">help.eshop.com</span>
              </div>
            </a>

            <a
              href="mailto:egypt@eshop.com"
              className="flex items-center gap-2.5 text-slate-700 hover:text-primary transition-colors group"
            >
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-2xs border border-slate-200 group-hover:border-primary transition-colors">
                <Mail className="w-4 h-4 text-slate-600 group-hover:text-primary" />
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-400 font-bold">
                  الدعم عبر البريد الإلكتروني
                </span>
                <span className="text-xs font-black">egypt@eshop.com</span>
              </div>
            </a>

            <a
              href="tel:16358"
              className="flex items-center gap-2.5 text-slate-700 hover:text-primary transition-colors group"
            >
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-2xs border border-slate-200 group-hover:border-primary transition-colors">
                <Phone className="w-4 h-4 text-slate-600 group-hover:text-primary" />
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-400 font-bold">
                  الدعم عبر الجوال
                </span>
                <span className="text-xs font-black">16358</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* 2. شبكة الأقسام والتصنيفات */}
      <div className="max-w-7xl mx-auto py-10 px-4 md:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {footerSections.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-2.5">
              <h4 className="text-xs font-black text-slate-900 border-b border-slate-100 pb-1.5">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-1.5">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      to={link.path}
                      className="text-[11px] font-semibold text-slate-500 hover:text-primary transition-colors line-clamp-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 3. الشريط السفلي (السوشيال ميديا وتطبيقات الموبايل) */}
      <div className="border-t border-slate-100 bg-slate-50/50 py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* شبكات التواصل الاجتماعي */}
          {/* شبكات التواصل الاجتماعي */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span className="text-xs font-black text-slate-800">
              تواصل معنا
            </span>
            <div className="flex items-center gap-2">
              {/* Facebook */}
              <a
                href="https://www.facebook.com"
                className="w-8 h-8 rounded-full bg-gray-200 text-slate-900 flex items-center justify-center font-bold hover:scale-110 transition-transform shadow-2xs"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com"
                className="w-8 h-8 rounded-full bg-gray-200 text-slate-900 flex items-center justify-center font-bold hover:scale-110 transition-transform shadow-2xs"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com"
                className="w-8 h-8 rounded-full bg-gray-200 text-slate-900 flex items-center justify-center font-bold hover:scale-110 transition-transform shadow-2xs"
                aria-label="Instagram"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current stroke-2"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com"
                className="w-8 h-8 rounded-full bg-gray-200 text-slate-900 flex items-center justify-center font-bold hover:scale-110 transition-transform shadow-2xs"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* حقوق الملكية */}
        <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-slate-200/60 text-center">
          <p className="text-[11px] font-bold text-slate-400">
            جميع الحقوق محفوظة © {new Date().getFullYear()} لمنصة E-Shop
          </p>
        </div>
      </div>
    </footer>
  );
}
