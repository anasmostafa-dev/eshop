import { useEffect, useState } from "react";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ProductTabs from "./ProductTabs";
import ProductOverview from "./ProductOverview";
import ProductReviews from "../Rate/ProductReviews";
import CardProductContainer from "./CardProductContainer";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts, getOneProduct } from "@/Redux/Actions/productAction";
import LoadingSpinner from "../Utility/LoadingSpinner";

const ProductDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getOneProduct(id));
  }, [dispatch, id]);

  const { products } = useSelector((state) => state.allProduct);
  const oneProduct = useSelector((state) => state.allProduct?.oneProduct);
  const oneProductRequestId = useSelector(
    (state) => state.allProduct?.oneProductRequestId,
  );
  const loading = useSelector(
    (state) => state.allProduct?.oneProductLoading,
  );
  const error = useSelector((state) => state.allProduct?.oneProductError);

  const item =
    oneProductRequestId === id ? oneProduct?.data || null : null;
  const categoryId = item?.category?._id;

  useEffect(() => {
    if (categoryId) {
      dispatch(
        getAllProducts(10, 1, "", "", { categories: [{ id: categoryId }] }),
      );
    }
  }, [dispatch, categoryId]);

  const relatedProducts = Array.isArray(products?.data)
    ? products.data.filter((p) => (p._id || p.id) !== id)
    : Array.isArray(products)
      ? products.filter((p) => (p._id || p.id) !== id)
      : [];
  console.log(relatedProducts);
  const [activeTab, setActiveTab] = useState("overview");

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (loading || oneProductRequestId !== id) {
    return <LoadingSpinner />;
  }
  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-white p-6 text-center font-bold text-red-600">
        {error}
      </div>
    );
  }
  if (!item?.title) return null;
  return (
    <>
      <div className="space-y-8">
        {/* 1. الجاليري والتفاصيل (2 Columns) */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xs border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* معرض الصور - 5 أعمدة */}
          <div className="lg:col-span-5">
            <ProductGallery
              id={id}
              images={[item.coverImage, ...(item.images || [])].filter(Boolean)}
              title={item.title}
            />
          </div>

          {/* معلومات المنتج والشراء - 7 أعمدة */}
          <div className="lg:col-span-7">
            <ProductInfo id={id} product={item} />
          </div>
        </div>

        {/* 2. شريط التبويبات الثابت عند السكرول */}
        <ProductTabs activeTab={activeTab} onTabChange={scrollToSection} />

        {/* 3. أقسام التفاصيل والتقييمات */}
        <div className="space-y-8">
          <section id="overview">
            <ProductOverview description={item.desc} />
          </section>

          <section id="reviews">
            <ProductReviews
              rating={item.ratingsAvg}
              reviewsCount={item.ratingsQty}
            />
          </section>
        </div>
      </div>
      <div>
        {relatedProducts.length > 0 && (
          <CardProductContainer
            title="قد يعجبك أيضاً"
            products={relatedProducts}
            path="/products"
          />
        )}
      </div>
    </>
  );
};

export default ProductDetails;
