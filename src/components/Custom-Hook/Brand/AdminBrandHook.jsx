import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  deleteBrand,
  getAllBrand,
  getBrandsStats,
} from "@/Redux/Actions/brandAction";

const PAGE_LIMIT = 12;

const AdminBrandHook = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const dispatch = useDispatch();

  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const paginationResult = useSelector(
    (state) => state.allBrand.brand?.paginationResult,
  );
  const brandsData = useSelector((state) => state.allBrand.brand);
  const loading = useSelector((state) => state.allBrand.loading);

  const pageCount = paginationResult?.numberOfPages || 0;

  useEffect(() => {
    dispatch(getAllBrand(PAGE_LIMIT, page, searchQuery));
  }, [dispatch, page, searchQuery]);

  useEffect(() => {
    dispatch(getBrandsStats());
  }, [dispatch]);

  const handleOpenCreateModal = () => {
    setSelectedBrand(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (brand) => {
    setSelectedBrand(brand);
    setIsModalOpen(true);
  };

  const handleDeleteBrand = async (id) => {
    if (!id) return;

    try {
      const isConfirmed = window.confirm("هل أنت متأكد من حذف هذا البراند؟");
      if (!isConfirmed) return;

      const isLastItemOnPage = brandsData?.data?.length === 1 && page > 1;
      const targetPage = isLastItemOnPage ? page - 1 : page;

      await toast.promise(
        (async () => {
          const res = await dispatch(deleteBrand(id));
          if (res?.ok === false) {
            throw new Error(res?.error?.message || "تعذر حذف البراند");
          }
          await Promise.all([
            dispatch(getAllBrand(PAGE_LIMIT, targetPage, searchQuery)),
            dispatch(getBrandsStats()),
          ]);
        })(),
        {
          loading: "جاري حذف البراند...",
          success: <b>تم حذف البراند بنجاح</b>,
          error: (err) => <b>{err?.message || "تعذر حذف البراند"}</b>,
        },
      );
    } catch (err) {
      console.error("Failed to delete brand:", err);
    }
  };

  return [
    selectedBrand,
    searchQuery,
    setSearchQuery,
    handleDeleteBrand,
    isModalOpen,
    loading,
    pageCount,
    handleOpenCreateModal,
    handleOpenEditModal,
    setIsModalOpen,
    brandsData,
  ];
};

export default AdminBrandHook;
