import { Activity, CheckCircle2, AlertTriangle, ShieldX } from "lucide-react";
import KpiCard from "../Dashboard/KpiCard";

const AuditKPIs = ({ logs }) => {
  const totalLogs = logs.length;
  const successLogs = logs.filter((l) => l.status === "success").length;
  const warningLogs = logs.filter((l) => l.status === "warning").length;
  const failedLogs = logs.filter((l) => l.status === "failed").length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <KpiCard
        title="إجمالي السجلات"
        value={totalLogs}
        change="+18%"
        isPositive={true}
        subtext="خلال هذا الأسبوع"
        icon={Activity}
        badgeBg="bg-blue-50 text-blue-600 border-blue-100"
      />

      <KpiCard
        title="العمليات الناجحة"
        value={successLogs}
        change="+92%"
        isPositive={true}
        subtext="نسبة الاستقرار العامة"
        icon={CheckCircle2}
        badgeBg="bg-emerald-50 text-emerald-600 border-emerald-100"
      />

      <KpiCard
        title="تنبيهات وإجراءات حساسة"
        value={warningLogs}
        change="+2"
        isPositive={false}
        subtext="تحتاج إلى مراجعة"
        icon={AlertTriangle}
        badgeBg="bg-amber-50 text-amber-600 border-amber-100"
      />

      <KpiCard
        title="محاولات أمان فاشلة"
        value={failedLogs}
        change="-50%"
        isPositive={true}
        subtext="مقارنة بالأسبوع الماضي"
        icon={ShieldX}
        badgeBg="bg-rose-50 text-rose-600 border-rose-100"
      />
    </div>
  );
};

export default AuditKPIs;
