/* eslint-disable react-hooks/set-state-in-effect */
import {
  createReview,
  deleteReview,
  getAllReviews,
  resetCreateReview,
  resetDeleteReview,
  resetUpdateReview,
  updateReview,
} from "@/Redux/Actions/reviewAction";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const useProductReviewsHook = ( propProductId, reviewsCount ) => {
  const { id } = useParams();
  const productId = propProductId || id;

  // إضافة مراجعة جديدة
  const [title, setTitle] = useState("");
  const [selectedRating, setSelectedRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // تعديل مراجعة (عبر EditReviewModal)
  const [editingReview, setEditingReview] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // حذف مراجعة
  const [deletingReviewId, setDeletingReviewId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const allReviewsRes = useSelector((state) => state.review.allReviews);
  const createReviewRes = useSelector((state) => state.review.createReview);
  const updateReviewRes = useSelector((state) => state.review.updateReview);
  const deleteReviewRes = useSelector((state) => state.review.deleteReview);
  const reviewsLoading = useSelector((state) => state.review.loading);

  const reviewsList = Array.isArray(allReviewsRes?.data)
    ? allReviewsRes.data
    : Array.isArray(allReviewsRes?.reviews)
      ? allReviewsRes.reviews
      : [];

  const totalReviews =
    allReviewsRes?.results ??
    allReviewsRes?.total ??
    reviewsList.length ??
    reviewsCount;

  useEffect(() => {
    if (!productId) return;
    dispatch(getAllReviews(productId));
  }, [dispatch, productId]);

  // --- إضافة مراجعة ---
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("يجب تسجيل الدخول أولاً لإضافة تقييم");
      navigate("/login");
      return;
    }

    if (user.role === "admin") {
      toast.error("لا يُسمح للمشرفين بإضافة تقييمات للمنتجات");
      return;
    }

    if (!title.trim()) {
      toast.error("من فضلك اكتب تعليقك على المنتج");
      return;
    }

    if (selectedRating < 1 || selectedRating > 5) {
      toast.error("من فضلك اختر تقييماً من 1 إلى 5 نجوم");
      return;
    }

    if (!productId) {
      toast.error("تعذر تحديد المنتج");
      return;
    }

    setIsSubmitting(true);
    dispatch(resetCreateReview());
    await dispatch(
      createReview(productId, {
        title: title.trim(),
        rating: selectedRating,
      }),
    );
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (!createReviewRes || isSubmitting) return;

    const isSuccess =
      createReviewRes.status === "success" ||
      createReviewRes.status === "Success" ||
      Boolean(createReviewRes.data?._id);

    if (isSuccess) {
      toast.success("تم إضافة تقييمك بنجاح!");
      setTitle("");
      setSelectedRating(5);
      dispatch(resetCreateReview());
      if (productId) {
        dispatch(getAllReviews(productId));
      }
      return;
    }

    const errorMessage =
      createReviewRes.errors?.[0]?.msg ||
      createReviewRes.message ||
      "تعذر إضافة التقييم، حاول مرة أخرى";

    toast.error(errorMessage);
    dispatch(resetCreateReview());
  }, [createReviewRes, isSubmitting, dispatch, productId]);

  // --- تعديل مراجعة ---
  const handleOpenEditModal = (review) => {
    setEditingReview(review);
  };

  const handleCloseEditModal = () => {
    if (isUpdating) return;
    setEditingReview(null);
  };

  const handleUpdateReviewSubmit = async ({ reviewId, data }) => {
    if (!reviewId) return;

    setIsUpdating(true);
    dispatch(resetUpdateReview());
    await dispatch(updateReview(reviewId, data));
    setIsUpdating(false);
  };

  useEffect(() => {
    if (!updateReviewRes || isUpdating) return;

    const isSuccess =
      updateReviewRes.status === "success" ||
      updateReviewRes.status === "Success" ||
      Boolean(updateReviewRes.data?._id);

    if (isSuccess) {
      toast.success("تم تعديل تقييمك بنجاح!");
      setEditingReview(null);
      dispatch(resetUpdateReview());
      if (productId) dispatch(getAllReviews(productId));
      return;
    }

    toast.error(
      updateReviewRes.errors?.[0]?.msg ||
        updateReviewRes.message ||
        "تعذر تعديل التقييم، حاول مرة أخرى",
    );
    dispatch(resetUpdateReview());
  }, [updateReviewRes, isUpdating, dispatch, productId]);

  // --- حذف مراجعة ---
  const openDeleteModal = (reviewId) => {
    setDeletingReviewId(reviewId);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeletingReviewId(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingReviewId) return;

    setIsDeleting(true);
    dispatch(resetDeleteReview());
    await dispatch(deleteReview(deletingReviewId));
    setIsDeleting(false);
  };

  useEffect(() => {
    if (!deleteReviewRes || isDeleting) return;

    const isError =
      Boolean(deleteReviewRes.errors?.length) ||
      deleteReviewRes.status === "error" ||
      deleteReviewRes.status === "fail";

    if (isError) {
      toast.error(
        deleteReviewRes.errors?.[0]?.msg ||
          deleteReviewRes.message ||
          "تعذر حذف التقييم، حاول مرة أخرى",
      );
      dispatch(resetDeleteReview());
      return;
    }

    const isSuccess =
      Boolean(deleteReviewRes.deleted) ||
      deleteReviewRes.status === "success" ||
      deleteReviewRes.status === "Success" ||
      deleteReviewRes.status === 204;

    if (isSuccess) {
      toast.success(deleteReviewRes.message || "تم حذف التقييم بنجاح");
      setDeletingReviewId(null);
      dispatch(resetDeleteReview());
      if (productId) {
        dispatch(getAllReviews(productId));
      }
    }
  }, [deleteReviewRes, isDeleting, dispatch, productId]);

  useEffect(() => {
    return () => {
      dispatch(resetCreateReview());
      dispatch(resetUpdateReview());
      dispatch(resetDeleteReview());
    };
  }, [dispatch]);

  return [
    totalReviews,
    handleSubmit,
    setHoverRating,
    selectedRating,
    hoverRating,
    isSubmitting,
    setSelectedRating,
    title,
    setTitle,
    reviewsList,
    reviewsLoading,
    openDeleteModal,
    handleOpenEditModal,
    user,
    navigate,
    productId,
    editingReview,
    deletingReviewId,
    handleCloseEditModal,
    handleUpdateReviewSubmit,
    isUpdating,
    isDeleting,
    closeDeleteModal,
    handleConfirmDelete,
  ];
};

export default useProductReviewsHook;
