import { getAllProducts } from "@/Redux/Actions/productAction";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const NavbarSearchHook = () => {
  const dispatch = useDispatch();

  const [searchWord, setSearchWord] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const allProducts = useSelector(
    (state) => state.allProduct?.products?.data || [],
  );

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  const onChange = (e) => {
    const word = e.target.value;
    setSearchWord(word);

    if (word.trim() !== "") {
      setIsDropdownOpen(true); // افتح القائمة لو المستخدم كتب حاجة
    } else {
      setIsDropdownOpen(false); // اقفلها لو الـ input فاضي
    }
  };
  const filteredProducts =
    searchWord.trim() === ""
      ? []
      : allProducts
          .filter((item) =>
            item.title?.toLowerCase().includes(searchWord.toLowerCase()),
          )
          .slice(0, 5);

  return [
    searchWord,
    setSearchWord,
    onChange,
    filteredProducts,
    isDropdownOpen,
    setIsDropdownOpen,
  ];
};

export default NavbarSearchHook;
