import { useState, useRef, useEffect } from "react";
import {
  Edit,
  Key,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  MoreVertical,
} from "lucide-react";

// مكون قائمة الإجراءات (Dropdown)
const ActionDropdown = ({
  user,
  onEdit,
  onChangePassword,
  onToggleStatus,
  onDelete,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // إغلاق القائمة عند الضغط في أي مكان خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-right" ref={dropdownRef}>
      {/* زر الثلاث نقاط */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all focus:outline-none"
        title="خيارات الإجراءات"
      >
        <MoreVertical size={18} />
      </button>

      {/* قائمة الخيارات */}
      {isOpen && (
        <div className="absolute left-0 mt-1 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 transition-all animate-in fade-in zoom-in-95 duration-100">
          {/* تعديل */}
          <button
            onClick={() => {
              setIsOpen(false);
              onEdit(user);
            }}
            className="w-full text-right px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
          >
            <Edit size={15} className="text-blue-600" />
            <span>تعديل البيانات</span>
          </button>

          {/* تغيير كلمة المرور */}
          <button
            onClick={() => {
              setIsOpen(false);
              onChangePassword(user);
            }}
            className="w-full text-right px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
          >
            <Key size={15} className="text-amber-600" />
            <span>تغيير كلمة المرور</span>
          </button>

          {/* حظر / إلغاء حظر */}
          <button
            onClick={() => {
              setIsOpen(false);
              onToggleStatus(user);
            }}
            className="w-full text-right px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2.5 transition-colors"
          >
            {user.status === "active" ? (
              <>
                <ShieldAlert size={15} className="text-rose-600" />
                <span>حظر المستخدم</span>
              </>
            ) : (
              <>
                <ShieldCheck size={15} className="text-emerald-600" />
                <span>إلغاء الحظر</span>
              </>
            )}
          </button>

          <div className="my-1 border-t border-gray-100" />

          {/* حذف */}
          <button
            onClick={() => {
              setIsOpen(false);
              onDelete(user.id);
            }}
            className="w-full text-right px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 transition-colors"
          >
            <Trash2 size={15} className="text-rose-600" />
            <span>حذف المستخدم</span>
          </button>
        </div>
      )}
    </div>
  );
};

const UsersTable = ({
  users,
  onEdit,
  onChangePassword,
  onToggleStatus,
  onDelete,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto min-h-[300px]">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              <th className="py-4 px-4">الصورة والاسم</th>
              <th className="py-4 px-4">البريد الإلكتروني</th>
              <th className="py-4 px-4">الدور</th>
              <th className="py-4 px-4">الحالة</th>
              <th className="py-4 px-4">رقم الهاتف</th>
              <th className="py-4 px-4 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-center text-gray-400">
                  لا يوجد مستخدمون مطابقون للبحث
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id || user._id}
                  className="hover:bg-gray-50/60 transition-all"
                >
                  {/* Avatar + Name */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          user.avatar ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            user.name
                          )}&background=0D8ABC&color=fff`
                        }
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover border border-gray-200"
                        loading="lazy"
                      />
                      <span className="font-semibold text-gray-800">
                        {user.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3 px-4 text-gray-600">{user.email}</td>

                  {/* Role */}
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                      {user.role === "admin"
                        ? "مسؤول"
                        : user.role === "manager"
                        ? "مدير"
                        : "مستخدم"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                        user.status === "active"
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                          : "bg-rose-50 text-rose-600 border border-rose-200"
                      }`}
                    >
                      {user.status === "active" ? "نشط" : "محظور"}
                    </span>
                  </td>

                  {/* Phone */}
                  <td className="py-3 px-4 text-gray-600 dir-ltr text-right">
                    {user.phone || "غير محدد"}
                  </td>

                  {/* Actions Dropdown */}
                  <td className="py-3 px-4 text-center">
                    <ActionDropdown
                      user={user}
                      onEdit={onEdit}
                      onChangePassword={onChangePassword}
                      onToggleStatus={onToggleStatus}
                      onDelete={onDelete}
                    />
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

export default UsersTable;