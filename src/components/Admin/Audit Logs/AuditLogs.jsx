import { ShieldAlert, Sparkles } from "lucide-react";

const AuditLogs = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6" dir="rtl">
      {/* عنوان الصفحة */}
      <div>
        <h1 className="text-xl font-black text-gray-900 tracking-tight">
          سجلات تدقيق النظام (Audit Logs)
        </h1>
        <p className="text-xs font-semibold text-gray-400 mt-1">
          متابعة أنشطة التعديل والأمان والإجراءات المنفذة في النظام.
        </p>
      </div>

      {/* بانر "قريباً" ضخم ومضيء بنبضة تقيد وتطفي */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-400/40 bg-slate-950 px-6 py-16 sm:py-24 text-center shadow-2xl">
        {/* إضاءة خلفية خفيفة متوهجة */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-emerald-500/20 blur-3xl animate-pulse" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
          {/* شارة علوية */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-black text-emerald-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
            <Sparkles className="w-3.5 h-3.5" />
            <span>قيد التطوير — انتظرونا</span>
          </div>

          {/* كلمة قريباً الضخمة التي تقيد وتطفي */}
          <h2 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tight text-emerald-400 animate-pulse drop-shadow-[0_0_28px_rgba(52,211,153,0.75)] select-none">
            قريباً
          </h2>

          {/* وصف مختصر */}
          <div className="max-w-xl space-y-2">
            <p className="text-sm sm:text-base font-extrabold text-slate-200 flex items-center justify-center gap-2">
              <ShieldAlert className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>نظام متكامل لتسجيل ومراقبة كل العمليات الحساسة</span>
            </p>
            <p className="text-xs font-bold text-slate-400 leading-relaxed">
              نعمل حالياً على تجهيز سجل كامل يوثق التعديلات والصلاحيات
              والعمليات الإدارية بدقة عالية ومؤشرات فورية.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditLogs;