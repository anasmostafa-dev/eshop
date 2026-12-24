import { X, User, Globe, Laptop, Clock, ShieldAlert } from "lucide-react";

const AuditLogDetailsModal = ({ log, onClose }) => {
  if (!log) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex justify-center items-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-100">
        {/* الهيدر */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
          <div>
            <h3 className="font-extrabold text-base text-gray-900">
              تفاصيل سجل التدقيق
            </h3>
            <span className="text-xs text-gray-400 font-mono">{log.id}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* محتوى التفاصيل */}
        <div className="space-y-4 text-xs">
          {/* معلومات الفاعل */}
          <div className="bg-gray-50/80 p-3.5 rounded-2xl border border-gray-100 space-y-2">
            <div className="flex items-center gap-2 font-bold text-gray-700">
              <User size={15} className="text-blue-600" />
              <span>من قام بالإجراء:</span>
            </div>
            <div className="text-gray-600 mr-6 space-y-0.5">
              <p>
                <strong className="text-gray-800">{log.user.name}</strong> (
                {log.user.role})
              </p>
              <p className="text-gray-400">{log.user.email}</p>
            </div>
          </div>

          {/* تفاصيل البيئة والإجراء */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-gray-600">
                <Globe size={14} className="text-emerald-600" />
                <span>عنوان IP:</span>
              </div>
              <p className="font-mono text-gray-800 font-bold mr-5 dir-ltr text-right">
                {log.ip}
              </p>
            </div>

            <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-gray-600">
                <Clock size={14} className="text-amber-600" />
                <span>التوقيت:</span>
              </div>
              <p className="text-gray-800 font-semibold mr-5">
                {new Date(log.createdAt).toLocaleTimeString("ar-EG")}
              </p>
            </div>
          </div>

          <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-gray-600">
              <Laptop size={14} className="text-purple-600" />
              <span>متصفح / جهاز المستخدم:</span>
            </div>
            <p className="text-gray-800 mr-5 font-semibold">{log.device}</p>
          </div>

          {/* التغيرات والتفاصيل الإضافية */}
          {log.details && (
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-gray-800">
                <ShieldAlert size={15} className="text-rose-500" />
                <span>البيانات والملاحظات:</span>
              </div>

              <div className="bg-slate-900 text-slate-100 p-3.5 rounded-2xl font-mono text-[11px] overflow-x-auto dir-ltr">
                <pre>{JSON.stringify(log.details, null, 2)}</pre>
              </div>
            </div>
          )}
        </div>

        {/* أزرار الإغلاق */}
        <div className="mt-6 pt-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition-all"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuditLogDetailsModal;