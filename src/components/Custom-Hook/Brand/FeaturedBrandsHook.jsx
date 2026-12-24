import { getAllBrand } from "@/Redux/Actions/brandAction";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

const FeaturedBrandsHook = () => {
  const scrollRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllBrand(20, 1, ""));
  }, [dispatch]);

  const brand = useSelector((state) => state.allBrand.brand);
  const loading = useSelector((state) => state.allBrand.loading);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return [brand, loading, handleScroll, scrollRef];
};

export default FeaturedBrandsHook;
