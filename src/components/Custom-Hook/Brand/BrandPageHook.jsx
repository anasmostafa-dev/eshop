import { getAllBrand } from "@/Redux/Actions/brandAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const BrandPageHook = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const keyword = searchParams.get("keyword") || "";

  useEffect(() => {
    dispatch(getAllBrand(12, page, keyword));
  }, [dispatch, page, keyword]);

  const brand = useSelector((state) => state.allBrand.brand);
  const loading = useSelector((state) => state.allBrand.loading);
  const pageCount = brand?.paginationResult?.numberOfPages || 0;

  return [brand, loading, pageCount];
};

export default BrandPageHook;
