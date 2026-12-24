import { CheckCircle2, Phone, Mail, User, ShieldCheck } from "lucide-react";

const ProfileHeader = ({ userData }) => {
  // 1. تحويل Enum الـ role من السكيما للنص العربي المناسب
  const getRoleLabel = (role) => {
    switch (role) {
      case "admin":
        return "مدير النظام (Admin)";
      case "manager":
        return "مشرف النظام (Manager)";
      case "user":
      default:
        return "عميل مسجل";
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b1329] via-[#111c38] to-[#0a1122] text-white p-6 sm:p-8 shadow-2xl border border-slate-800/80 dir-rtl">
      {/* خلفية جمالية مموهة - Radial Blur Overlay */}
      <div className="absolute -right-16 -top-16 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* المحتوى الرئيسي */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* الجزء الأيمن: الصورة المعرفية والتفاصيل */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-right gap-5">
          {/* Avatar (مطابق لحقل image) */}
          <div className="relative shrink-0 group">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full ring-4 ring-blue-500/30 ring-offset-4 ring-offset-[#0b1329] overflow-hidden bg-slate-800 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
              {userData?.image || userData?.avatar ? (
                <img
                  src={userData.image || userData.avatar}
                  alt={userData?.name || "صورة المستخدم"}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <User className="w-12 h-12 text-slate-400" />
              )}
            </div>
          </div>

          {/* معلومات الاسم والتواصل */}
          <div className="space-y-4">
            {/* الاسم وحالة الحساب Active */}
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide">
                {userData?.name || "مستخدم جديد"}
              </h2>
              {userData?.isActive !== false && (
                <CheckCircle2
                  size={20}
                  className="text-emerald-400 fill-emerald-500/20 shrink-0"
                  title="حساب نشط"
                />
              )}
            </div>

            {/* Role / الصلاحية */}
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs sm:text-sm font-semibold text-slate-300">
              <ShieldCheck size={15} className="text-blue-400 shrink-0" />
              <span>{getRoleLabel(userData?.role)}</span>
            </div>

            {/* الهاتف والبريد الإلكتروني */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1 text-xs text-slate-300 font-medium">
              {userData?.phone && (
                <div className="flex items-center gap-1.5 dir-ltr">
                  <Phone size={13} className="text-blue-400 shrink-0" />
                  <span className="font-mono text-slate-200">
                    {userData.phone}
                  </span>
                </div>
              )}

              {userData?.email && (
                <div className="flex items-center gap-1.5">
                  <Mail size={13} className="text-blue-400 shrink-0" />
                  <span className="font-sans dir-ltr text-slate-200">
                    {userData.email}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
