/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import KpiCoupons from "./KpiCoupons";
import CouponFilterHeader from "./CouponFilterHeader";
import CouponTable from "./CouponTable";
import CouponModal from "./CouponModal";
import AppPagination from "@/components/Utility/pagination";
import {
  getAllCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
  resetCouponAction,
  getCouponsStats,
} from "@/Redux/Actions/couponAction";
import toast from "react-hot-toast";

const CouponsSkeleton = () => (
  <div className="space-y-4 animate-pulse">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className="h-24 bg-white rounded-2xl border border-slate-200/80 p-4"
        />
      ))}
    </div>
    <div className="h-64 bg-white rounded-2xl border border-slate-200/80 p-5" />
  </div>
);

const Coupons = () => {
  const dispatch = useDispatch();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("discount_desc");
  const [minDiscount, setMinDiscount] = useState("");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [createdDate, setCreatedDate] = useState("");
  const [expireDate, setExpireDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  const {
    coupons = [],
    paginationResult = { numberOfPages: 1 },
    couponLoading = false,
    couponActionResult = null,
  } = useSelector((state) => state.coupons || {});

  useEffect(() => {
    dispatch(getAllCoupons(currentPage, 50));
  }, [dispatch, currentPage]);

  useEffect(() => {
    if (!couponActionResult) return;

    if (couponActionResult.status === "success") {
      if (couponActionResult.type === "create") {
        toast.success("تم إنشاء الكوبون بنجاح");
        setIsModalOpen(false);
      } else if (couponActionResult.type === "update") {
        toast.success("تم تحديث الكوبون بنجاح");
        setIsModalOpen(false);
      } else if (couponActionResult.type === "delete") {
        toast.success("تم حذف الكوبون بنجاح");
      }

      Promise.all([
        dispatch(getAllCoupons(currentPage, 50)),
        dispatch(getCouponsStats()),
      ]);
      dispatch(resetCouponAction());
    } else {
      const errMsg =
        couponActionResult.errors?.[0]?.msg ||
        couponActionResult.message ||
        "حدث خطأ أثناء تنفيذ العملية";
      toast.error(errMsg);
      dispatch(resetCouponAction());
    }
  }, [couponActionResult, dispatch, currentPage]);

  // Dynamic Search & Filtering
  const filteredCoupons = useMemo(() => {
    const now = new Date();

    return coupons
      .filter((coupon) => {
        const matchesSearch = coupon.name
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase().trim());

        const isExpired = new Date(coupon.expire) < now;
        let matchesStatus = true;
        if (statusFilter === "active") matchesStatus = !isExpired;
        if (statusFilter === "expired") matchesStatus = isExpired;

        let matchesMinDisc = true;
        let matchesMaxDisc = true;
        if (minDiscount !== "")
          matchesMinDisc = Number(coupon.discount) >= Number(minDiscount);
        if (maxDiscount !== "")
          matchesMaxDisc = Number(coupon.discount) <= Number(maxDiscount);

        let matchesCreated = true;
        if (createdDate && coupon.createdAt) {
          const cDate = new Date(coupon.createdAt).toISOString().split("T")[0];
          matchesCreated = cDate === createdDate;
        }

        let matchesExpire = true;
        if (expireDate && coupon.expire) {
          const eDate = new Date(coupon.expire).toISOString().split("T")[0];
          matchesExpire = eDate === expireDate;
        }

        return (
          matchesSearch &&
          matchesStatus &&
          matchesMinDisc &&
          matchesMaxDisc &&
          matchesCreated &&
          matchesExpire
        );
      })
      .sort((a, b) => {
        if (sortBy === "discount_desc") return b.discount - a.discount;
        if (sortBy === "discount_asc") return a.discount - b.discount;
        if (sortBy === "newest")
          return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === "oldest")
          return new Date(a.createdAt) - new Date(b.createdAt);
        return 0;
      });
  }, [
    coupons,
    searchQuery,
    statusFilter,
    minDiscount,
    maxDiscount,
    createdDate,
    expireDate,
    sortBy,
  ]);

  const handleOpenCreateModal = () => {
    setSelectedCoupon(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (coupon) => {
    setSelectedCoupon(coupon);
    setIsModalOpen(true);
  };

  const handleSaveCoupon = async (formData) => {
    const payload = {
      name: formData.name.trim(),
      discount: Number(formData.discount),
      expire: new Date(formData.expire).toISOString(),
    };

    if (selectedCoupon) {
      await dispatch(updateCoupon(selectedCoupon._id, payload));
    } else {
      await dispatch(createCoupon(payload));
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الكوبون؟")) {
      await dispatch(deleteCoupon(id));
    }
  };

  const totalPages = paginationResult?.numberOfPages || 1;
  const isInitialLoading = couponLoading && coupons.length === 0;

  return (
    <div className="min-h-screen">
      <div className="mb-6">
        <h1 className="text-xl font-black text-slate-900">
          إدارة الكوبونات والخصومات
        </h1>
        <p className="text-xs font-bold text-slate-400 mt-1">
          إنشاء وتعديل كوبونات الخصم وتتبع حالاتها ونسب التخفيض المتاحة
        </p>
      </div>

      {isInitialLoading ? (
        <CouponsSkeleton />
      ) : (
        <>
          <KpiCoupons />

          <CouponFilterHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            minDiscount={minDiscount}
            onMinDiscountChange={setMinDiscount}
            maxDiscount={maxDiscount}
            onMaxDiscountChange={setMaxDiscount}
            createdDate={createdDate}
            onCreatedDateChange={setCreatedDate}
            expireDate={expireDate}
            onExpireDateChange={setExpireDate}
            onOpenCreateModal={handleOpenCreateModal}
          />

          <CouponTable
            coupons={filteredCoupons}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteCoupon}
          />

          <CouponModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveCoupon}
            initialData={selectedCoupon}
            isLoading={couponLoading}
          />

          {totalPages > 1 && (
            <AppPagination
              totalPages={totalPages}
              onPress={(page) => setCurrentPage(page)}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Coupons;
