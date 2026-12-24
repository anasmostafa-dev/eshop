import { Eye, Shield, Users, Cpu, KeyRound } from "lucide-react";

const getCategoryBadge = (category) => {
  switch (category) {
    case "USERS":
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-100">
          <Users size={13} /> المستخدمين
        </span>
      );
    case "AUTH":
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-100">
          <KeyRound size={13} /> الأمان والدخول
        </span>
      );
    case "SYSTEM":
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
          <Cpu size={13} /> النظام
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-gray-50 text-gray-700 border border-gray-100">
          <Shield size={13} /> عام
        </span>
      );
  }
};

const getStatusBadge = (status) => {
  switch (status) {
    case "success":
      return (
        <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-200">
          ناجح
        </span>
      );
    case "warning":
      return (
        <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-50 text-amber-600 border border-amber-200">
          تنبيه
        </span>
      );
    case "failed":
      return (
        <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-50 text-rose-600 border border-rose-200">
          فاشل
        </span>
      );
    default:
      return null;
  }
};

const AuditLogsTable = ({ logs, onViewDetails }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto min-h-[300px]">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="py-4 px-4">المستخدم</th>
              <th className="py-4 px-4">الإجراء والتصنيف</th>
              <th className="py-4 px-4">الحالة</th>
              <th className="py-4 px-4">عنوان IP / الجهاز</th>
              <th className="py-4 px-4">التاريخ والوقت</th>
              <th className="py-4 px-4 text-center">التفاصيل</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {logs.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-10 text-center text-gray-400 font-semibold">
                  لا توجد سجلات تدقيق مطابقة للبحث
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/60 transition-all">
                  {/* المستخدم */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          log.user.avatar ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            log.user.name
                          )}&background=64748b&color=fff`
                        }
                        alt={log.user.name}
                        className="w-9 h-9 rounded-full object-cover border border-gray-200"
                        loading="lazy"
                      />
                      <div>
                        <span className="font-semibold text-gray-800 block text-xs">
                          {log.user.name}
                        </span>
                        <span className="text-[11px] text-gray-400 block font-medium">
                          {log.user.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* الإجراء والتصنيف */}
                  <td className="py-3 px-4">
                    <div className="flex flex-col items-start gap-1">
                      <span className="font-bold text-gray-800 text-xs">
                        {log.action}
                      </span>
                      {getCategoryBadge(log.category)}
                    </div>
                  </td>

                  {/* الحالة */}
                  <td className="py-3 px-4">{getStatusBadge(log.status)}</td>

                  {/* IP والجهاز */}
                  <td className="py-3 px-4 text-xs">
                    <span className="font-mono text-gray-700 block font-semibold dir-ltr text-right">
                      {log.ip}
                    </span>
                    <span className="text-gray-400 text-[11px] block truncate max-w-[150px]">
                      {log.device}
                    </span>
                  </td>

                  {/* التاريخ */}
                  <td className="py-3 px-4 text-xs font-semibold text-gray-600">
                    {new Date(log.createdAt).toLocaleString("ar-EG", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>

                  {/* زر التفاصيل */}
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onViewDetails(log)}
                      className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                      title="عرض التفاصيل"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditLogsTable;