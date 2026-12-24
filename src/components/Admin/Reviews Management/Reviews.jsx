import { useState, useMemo, useEffect } from "react";
import ReviewsKPIs from "./ReviewsKPIs";
import ReviewsFilterHeader from "./ReviewsFilterHeader";
import ReviewsTable from "./ReviewsTable";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteReview,
  getAllReviews,
  resetDeleteReview,
} from "@/Redux/Actions/reviewAction";
import toast from "react-hot-toast";
import AppPagination from "@/components/Utility/pagination";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";

const Reviews = () => {
  const dispatch = useDispatch();

  const reviewsRes = useSelector((state) => state.review?.allReviews);
  const loading = useSelector((state) => state.review?.loading);

  const reviewsData = reviewsRes?.data;
  const pagination = reviewsRes?.paginationResult || {};
  const currentPage = Number(pagination.currentPage || 1);
  const totalPages = pagination?.numberOfPages;

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRating, setSelectedRating] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [deletingReviewId, setDeletingReviewId] = useState(null);

  useEffect(() => {
    dispatch(getAllReviews(null, "", currentPage, 10));
  }, [dispatch, currentPage]);

  useEffect(() => {
    return () => {
      dispatch(resetDeleteReview());
    };
  }, [dispatch]);

  const handleDeleteReview = async (reviewId) => {
    const targetId = reviewId || deletingReviewId;
    if (!targetId) return;

    setDeletingReviewId(targetId);
    const res = await dispatch(deleteReview(targetId));
    setDeletingReviewId(null);
    dispatch(resetDeleteReview?.());

    if (res?.ok !== false) {
      toast.success("تم حذف التقييم بنجاح");
      dispatch(getAllReviews(null, "", currentPage, 10));
    } else {
      toast.error(res?.error?.message || "تعذر حذف التقييم");
    }
  };

  // تصفية وترتيب البيانات
  const filteredReviews = useMemo(() => {
    return reviewsData
      ?.filter((review) => {
        const matchesSearch =
          review.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          review.product?.title
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesRating =
          selectedRating === "all" ||
          review.rating === parseInt(selectedRating);

        return matchesSearch && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === "newest")
          return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === "oldest")
          return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === "highest") return b.rating - a.rating;
        if (sortBy === "lowest") return a.rating - b.rating;
        return 0;
      });
  }, [reviewsData, searchTerm, selectedRating, sortBy]);

  return (
    <div className="space-y-6">
      {/* 1. الكي بي ايز */}
      <ReviewsKPIs />

      {/* 2. الهيدر والفلترة */}
      <ReviewsFilterHeader
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedRating={selectedRating}
        setSelectedRating={setSelectedRating}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {}
      {/* 3. الجدول */}
      {loading ? (
        <div class="flex justify-center items-center">
          <LoadingSpinner />
        </div>
      ) : (
        <ReviewsTable
          reviews={filteredReviews}
          deletingReviewId={deletingReviewId}
          onDelete={handleDeleteReview}
        />
      )}

      {totalPages > 1 && <AppPagination totalPages={totalPages} />}
    </div>
  );
};

export default Reviews;
