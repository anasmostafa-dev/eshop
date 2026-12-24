import { getAllCategory } from "@/Redux/Actions/categoryAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const GetAllCategoriesHook = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllCategory(20, 1, ""));
  }, [dispatch]);

  const category = useSelector((state) => state.allCategory.category);
  // const loading = useSelector((state) => state.allCategory.loading);

  return [category];
};

export default GetAllCategoriesHook;
