import {
  User,
  Mail,
  Phone,
  Calendar,
  ShieldCheck,
  Edit3,
} from "lucide-react";

const MainDataProfile = ({ userData, onOpenEdit }) => {
  // تحويل تاريخ الإنشاء createdAt لتاريخ عربي منسق
  const formattedJoinedDate = userData?.createdAt
    ? new Date(userData.createdAt).toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "غير محدد";

  // تجهيز العناصر المربوطة مباشرة بالـ Schema
  const infoItems = [
    {
      id: "name",
      label: "الاسم الكامل",
      value: userData?.name || "غير محدد",
      icon: User,
    },
    {
      id: "email",
      label: "البريد الإلكتروني",
      value: userData?.email || "غير محدد",
      icon: Mail,
      isLtr: true,
    },
    {
      id: "phone",
      label: "رقم الجوال",
      value: userData?.phone || "غير محدد",
      icon: Phone,
      isLtr: true,
    },
    {
      id: "joinedDate",
      label: "تاريخ الانضمام",
      value: formattedJoinedDate,
      icon: Calendar,
    },
    {
      id: "status",
      label: "حالة الحساب",
      value: userData?.isActive !== false ? "حساب نشط وفعال" : "حساب معطل",
      icon: ShieldCheck,
      badge: true,
      isActiveStatus: userData?.isActive !== false,
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6 text-right dir-rtl">
      {/* عنوان القسم + زر التعديل */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <User className="w-5 h-5 text-emerald-800" />
          <span>البيانات الشخصية الرئيسية</span>
        </h3>

        {/* زر فتح مودال التعديل */}
        <button
          type="button"
          onClick={onOpenEdit}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200/80 transition-all cursor-pointer active:scale-95"
        >
          <Edit3 size={14} />
          <span>تعديل البيانات</span>
        </button>
      </div>

      {/* قائمة البيانات Key-Value */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {infoItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.id}
              className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-white text-emerald-800 border border-slate-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                <IconComponent size={18} />
              </div>

              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-extrabold text-slate-400 mb-0.5">
                  {item.label}
                </span>

                {item.badge ? (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${
                      item.isActiveStatus
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-rose-50 text-rose-700 border-rose-200"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.isActiveStatus ? "bg-emerald-800" : "bg-rose-600"
                      }`}
                    />
                    {item.value}
                  </span>
                ) : (
                  <span
                    className={`block text-xs font-bold text-slate-800 truncate ${
                      item.isLtr ? "dir-ltr text-right font-mono" : ""
                    }`}
                  >
                    {item.value}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MainDataProfile;
