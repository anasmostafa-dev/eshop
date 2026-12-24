import { getAllCategory } from "@/Redux/Actions/categoryAction";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

const HomeCategoryHook = () => {
  const scrollRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllCategory(20, 1, ""));
  }, [dispatch]);

  const category = useSelector((state) => state.allCategory.category);
  const loading = useSelector((state) => state.allCategory.loading);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };
  return [category, loading, handleScroll, scrollRef];
};

export default HomeCategoryHook;
