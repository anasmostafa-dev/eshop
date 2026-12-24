import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Users, UserCheck, UserX } from "lucide-react";
import KpiCard from "../Dashboard/KpiCard";
import { getUsersStats } from "../../../Redux/Actions/userAction";

const DEFAULT_STATS = {
  total: 0,
  active: 0,
  banned: 0,
};

const formatNumber = (num = 0) => Number(num || 0).toLocaleString("ar-EG");

const UsersKPIs = () => {
  const dispatch = useDispatch();
  const { usersStats, statsLoading } = useSelector((state) => state.users || {});

  useEffect(() => {
    dispatch(getUsersStats());
  }, [dispatch]);

  const stats = { ...DEFAULT_STATS, ...(usersStats || {}) };

  if (statsLoading && !usersStats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-32 bg-white border border-slate-200/80 rounded-2xl p-5 animate-pulse flex flex-col justify-between"
          >
            <div className="flex justify-between items-center">
              <div className="h-3 w-24 bg-slate-200 rounded" />
              <div className="h-10 w-10 bg-slate-200 rounded-2xl" />
            </div>
            <div className="h-6 w-28 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <KpiCard
        title="إجمالي المستخدمين"
        value={formatNumber(stats.total)}
        subtext="جميع الحسابات المسجلة"
        icon={Users}
        badgeBg="bg-blue-50 text-blue-600 border-blue-100"
      />

      <KpiCard
        title="المستخدمين المفعلين"
        value={formatNumber(stats.active)}
        subtext="الحسابات النشطة حالياً"
        icon={UserCheck}
        badgeBg="bg-emerald-50 text-emerald-600 border-emerald-100"
      />

      <KpiCard
        title="المستخدمين المحظورين"
        value={formatNumber(stats.banned)}
        subtext="الحسابات الموقوفة أو المحظورة"
        icon={UserX}
        badgeBg="bg-rose-50 text-rose-600 border-rose-100"
      />
    </div>
  );
};

export default UsersKPIs;