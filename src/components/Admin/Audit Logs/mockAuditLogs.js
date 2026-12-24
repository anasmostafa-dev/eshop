export const mockAuditLogs = [
  {
    id: "LOG-1001",
    user: {
      name: "أنس مصطفى",
      email: "anas@example.com",
      avatar:
        "https://ui-avatars.com/api/?name=Anas+Gad&background=0D8ABC&color=fff",
      role: "مسؤول",
    },
    action: "تعديل صلاحيات مستخدم",
    category: "USERS", // USERS | AUTH | SYSTEM | SETTINGS
    status: "success", // success | failed | warning
    severity: "HIGH", // LOW | MEDIUM | HIGH
    ip: "192.168.1.45",
    device: "Chrome / Windows 11",
    createdAt: "2026-09-15T21:30:00Z",
    details: {
      targetEntity: "المستخدم: أحمد علي",
      oldValue: { role: "مستخدم" },
      newValue: { role: "مدير" },
      note: "تمت ترقية الصلاحيات بناءً على طلب قسم الإدارة",
    },
  },
  {
    id: "LOG-1002",
    user: {
      name: "محمود حسن",
      email: "mahmoud@example.com",
      avatar:
        "https://ui-avatars.com/api/?name=Mahmoud+Hassan&background=22c55e&color=fff",
      role: "مدير",
    },
    action: "محاولة تسجيل دخول فاشلة",
    category: "AUTH",
    status: "failed",
    severity: "HIGH",
    ip: "41.235.10.12",
    device: "Firefox / macOS",
    createdAt: "2026-09-15T20:15:00Z",
    details: {
      targetEntity: "حساب الإدارة",
      failureReason: "كلمة المرور غير صحيحة (3 محاولات متتالية)",
    },
  },
  {
    id: "LOG-1003",
    user: {
      name: "سارة أحمد",
      email: "sara@example.com",
      avatar:
        "https://ui-avatars.com/api/?name=Sara+Ahmed&background=eab308&color=fff",
      role: "مستخدم",
    },
    action: "تغيير كلمة المرور",
    category: "AUTH",
    status: "success",
    severity: "MEDIUM",
    ip: "156.204.12.8",
    device: "Safari / iPhone",
    createdAt: "2026-09-15T18:40:00Z",
    details: {
      targetEntity: "الحساب الشخصي",
      note: "تم تحديث كلمة المرور بنجاح بواسطة المستخدم",
    },
  },
  {
    id: "LOG-1004",
    user: {
      name: "النظام الآلي",
      email: "system@bot.internal",
      avatar: null,
      role: "النظام",
    },
    action: "نسخ احتياطي لقاعدة البيانات",
    category: "SYSTEM",
    status: "success",
    severity: "LOW",
    ip: "127.0.0.1",
    device: "Internal Cron Job",
    createdAt: "2026-09-15T02:00:00Z",
    details: {
      targetEntity: "Database Backup v2.4",
      note: "تم حفظ النسخة الاحتياطية بنجاح بحجم 450MB",
    },
  },
  {
    id: "LOG-1005",
    user: {
      name: "أنس مصطفى",
      email: "anas@example.com",
      avatar:
        "https://ui-avatars.com/api/?name=Anas+Gad&background=0D8ABC&color=fff",
      role: "مسؤول",
    },
    action: "حظر مستخدم",
    category: "USERS",
    status: "warning",
    severity: "HIGH",
    ip: "192.168.1.45",
    device: "Chrome / Windows 11",
    createdAt: "2026-09-14T14:20:00Z",
    details: {
      targetEntity: "المستخدم: خالد عمر",
      oldValue: { status: "نشط" },
      newValue: { status: "محظور" },
      note: "تم الحظر لانتهاك سياسات الاستخدام",
    },
  },
];
