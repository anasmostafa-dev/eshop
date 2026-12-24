import { getAllProducts } from "@/Redux/Actions/productAction";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";

const SortingProductsStringHook = (filters = {}) => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const keyword = searchParams.get("keyword") || "";
  const sortBy = searchParams.get("sort") || "";

  const setSortBy = (sortType) => {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (sortType) {
        nextParams.set("sort", sortType);
      } else {
        nextParams.delete("sort");
      }
      nextParams.delete("page");
      return nextParams;
    });
  };

  const getSortQuery = (sortType) => {
    switch (sortType) {
      case "best-selling":
        return "-sold";
      case "price-low":
        return "price";
      case "price-high":
        return "-price";
      case "rating":
        return "-ratingsAvg";
      case "newest":
        return "-createdAt";
      default:
        return "";
    }
  };

  useEffect(() => {
    const sortString = getSortQuery(sortBy);
    dispatch(getAllProducts(25, page, keyword, sortString, filters));
  }, [dispatch, page, keyword, sortBy, filters]);

  return [sortBy, setSortBy];
};

export default SortingProductsStringHook;
