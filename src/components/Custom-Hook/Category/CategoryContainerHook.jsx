import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const CategoryContainerHook = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const keywordFromUrl = searchParams.get("keyword") || "";
  const [searchTerm, setSearchTerm] = useState(keywordFromUrl);

  useEffect(() => {
    if (searchTerm.trim() === keywordFromUrl.trim()) return;
    const timer = setTimeout(() => {
      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev);
        if (searchTerm.trim()) {
          newParams.set("keyword", searchTerm.trim());
        } else {
          newParams.delete("keyword");
        }
        newParams.set("page", "1");
        return newParams;
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, setSearchParams, keywordFromUrl]);

  return [searchTerm, setSearchTerm];
};

export default CategoryContainerHook;
