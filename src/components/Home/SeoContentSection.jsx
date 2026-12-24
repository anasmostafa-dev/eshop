import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function SeoContentSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="w-full bg-slate-100/60 border-y border-slate-200/80 py-8 px-4 sm:px-8 font-sans select-none text-right my-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* الفقرة الأولى - تظهر دائماً */}
        <div>
          <h3 className="text-sm sm:text-base font-black text-slate-900 mb-2">
            تجربة شوبينج أونلاين مختلفة في مصر مع إي شوب
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            تُعد منصة{" "}
            <span className="font-extrabold text-slate-900">إي شوب</span> الخيار
            الأفضل للتسوق عبر الإنترنت في مصر، لالتزامها بتقديم تجربة تسوق
            بمستوى عالمي. يحتوي موقع وتطبيق إي شوب على ملايين المنتجات الأصلية
            من{" "}
            <a
              href="/category/tech"
              className="text-primary hover:underline font-bold"
            >
              المنتجات الإلكترونية
            </a>
            ،{" "}
            <a
              href="/category/fashion"
              className="text-primary hover:underline font-bold"
            >
              الأزياء والموضة
            </a>
            ،{" "}
            <a
              href="/category/home"
              className="text-primary hover:underline font-bold"
            >
              مستلزمات المنزل والمطبخ
            </a>
            ، وغيرها الكثير. نلتزم بتوفير المنتجات الأصلية 100% بأفضل الأسعار
            وأعلى جودة.
          </p>
        </div>

        {/* باقي الفقرات - تظهر فقط عند الضغط على "قراءة المزيد" */}
        {isExpanded && (
          <div className="space-y-6 pt-2 animate-fadeIn">
            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 mb-2">
                اختار من أفضل المنتجات وأقوى البراندات على إي شوب
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                إذا كنت تبحث عن أحدث الموبايلات، اللابتوبات، والسماعات
                اللاسلكية، فستجد في قسم الإلكترونيات كل ما تحتاجه من أكبر
                العلامات التجارية مثل{" "}
                <span className="font-bold text-slate-800">
                  سامسونج، أبل، شاومي، ولينوفو
                </span>
                . بالإضافة إلى تشكيلة واسعة من مستلزمات العناية والجمال، الأزياء
                العصريّة، والأجهزة المنزلية التي تسهل عليك حياتك اليومية.
              </p>
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 mb-2">
                تسوق أونلاين في مصر بمنتهى السهولة
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                يوفر لك إي شوب خطط دفع مرنة تشمل{" "}
                <span className="font-bold text-slate-800">
                  الدفع عند الاستلام
                </span>
                ، البطاقات البنكية، وخيارات التقسيط المريحة. مع خدمة توصيل سريعة
                لجميع محافظات مصر وسياسة إرجاع واستبدال مرنة خلال 14 يوماً لتضمن
                تجربة شراء مريحة ومضمونة 100%.
              </p>
            </div>
          </div>
        )}

        {/* زر التبديل (قراءة المزيد / عرض أقل) */}
        <div className="pt-2 border-t border-slate-200/60">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1.5 text-xs font-black text-primary hover:underline cursor-pointer transition-colors"
          >
            {isExpanded ? (
              <>
                <span>عرض أقل</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>قراءة المزيد</span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
