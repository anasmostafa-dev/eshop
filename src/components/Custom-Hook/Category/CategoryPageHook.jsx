import { getAllCategory } from "@/Redux/Actions/categoryAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const CategoryPageHook = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const keyword = searchParams.get("keyword") || "";

  useEffect(() => {
    dispatch(getAllCategory(20, page, keyword));
  }, [dispatch, page, keyword]);

  const category = useSelector((state) => state.allCategory.category);
  const loading = useSelector((state) => state.allCategory.loading);
  const pageCount = category?.paginationResult?.numberOfPages || 0;

  return [category, loading, pageCount];
};

export default CategoryPageHook;
