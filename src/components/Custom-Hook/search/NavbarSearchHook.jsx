import { getAllProducts } from "@/Redux/Actions/productAction";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const NavbarSearchHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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

  const submitSearch = (e) => {
    e?.preventDefault();
    const keyword = searchWord.trim();
    setIsDropdownOpen(false);

    if (keyword) {
      navigate(`/products?keyword=${encodeURIComponent(keyword)}`);
    } else {
      navigate("/products");
    }
  };

  const filteredProducts =
    searchWord.trim() === ""
      ? []
      : allProducts
          .filter((item) => {
            const keyword = searchWord.trim().toLowerCase();
            const searchableText = [
              item.title,
              item.description,
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();

            return searchableText.includes(keyword);
          })
          .slice(0, 5);

  return [
    searchWord,
    setSearchWord,
    onChange,
    filteredProducts,
    isDropdownOpen,
    setIsDropdownOpen,
    submitSearch,
  ];
};

export default NavbarSearchHook;
