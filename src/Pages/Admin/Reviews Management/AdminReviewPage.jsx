import Reviews from "@/components/Admin/Reviews Management/Reviews";

const AdminReviewsPage = () => {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-black text-slate-900">إدارة التقييمات</h1>
        <p className="text-xs font-bold text-slate-400 mt-1">
          متابعة وتحليل مراجعات العملاء وتجارب الشراء
        </p>
      </div>

      <Reviews />
    </div>
  );
};

export default AdminReviewsPage;
