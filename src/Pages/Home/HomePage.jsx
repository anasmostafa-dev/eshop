import Slider from "@/components/Home/Slider";
import HomeCategory from "@/components/Home/HomeCategory";
import CardProductContainer from "@/components/Products/CardProductContainer";
import PromoBanner from "@/components/Home/PromoBanner";
import BudgetProducts from "@/components/Products/BudgetProducts";
import BannerGrid from "@/components/Home/BannerGrid";
import TrustFeaturesBar from "@/components/Home/TrustFeaturesBar";
import FeaturedBrands from "@/components/Brand/FeaturedBrands";
import SeoContentSection from "@/components/Home/SeoContentSection";
import {
  getAllProducts,
  getBestSellerProducts,
  getChildClothesProducts,
  getLatestProducts,
  getLessThan200Products,
  getMenClothesProducts,
  getTopRatedProducts,
  getWomenClothesProducts,
} from "@/Redux/Actions/productAction";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function HomePage() {
  const dispatch = useDispatch();

  const {
    products,
    bestSeller,
    topRated,
    latest,
    menClothes,
    womenClothes,
    childClothes,
    loadingByType,
  } = useSelector((state) => state.allProduct);

  useEffect(() => {
    dispatch(getAllProducts());
    dispatch(getBestSellerProducts());
    dispatch(getTopRatedProducts());
    dispatch(getLatestProducts());
    dispatch(getLessThan200Products());
    dispatch(getMenClothesProducts());
    dispatch(getWomenClothesProducts());
    dispatch(getChildClothesProducts());
  }, [dispatch]);

  return (
    <div class="text-center">
      <div class="px-5">
        <Slider />
        <HomeCategory />
        <CardProductContainer
          title="مقترحة لك"
          products={products}
          loading={loadingByType.products}
          path="/products"
        />
        <PromoBanner
          image="/1173.avif"
          link="/products/?category=6b2d603c301427158303c9dd"
        />
        <CardProductContainer
          title="الأكثر مبيعاً"
          btnTitle="شوف كله"
          path="/products?sort=best-selling"
          products={bestSeller}
          loading={loadingByType.bestSeller}
        />
        <CardProductContainer
          title="الأعلي تقييماً"
          btnTitle="شوف كله"
          path="/products?sort=rating"
          products={topRated}
          loading={loadingByType.topRated}
        />
        <CardProductContainer
          title="وصل حديثاً"
          btnTitle="شوف كله"
          path="/products?sort=newest"
          products={latest}
          loading={loadingByType.latest}
        />
        <BudgetProducts />
        <BannerGrid />
        <TrustFeaturesBar />
        <FeaturedBrands />
        <div class="w-full my-10 p-4 sm:p-6 md:p-8 bg-slate-300/80 border border-slate-200/90 rounded-3xl flex flex-col  shadow-2xs font-sans">
          <CardProductContainer
            title="أزياء الرجال"
            btnTitle="شوف كله"
            path="/products?category=6b2e57fbe0d9d0d5741f91b4"
            products={menClothes}
            loading={loadingByType.menClothes}
          />
          <CardProductContainer
            title="أزياء النساء"
            btnTitle="شوف كله"
            path="/products?category=6b2e57e3e0d9d0d5741f91b3"
            products={womenClothes}
            loading={loadingByType.womenClothes}
          />
          <CardProductContainer
            title="أزياء الأطفال"
            btnTitle="شوف كله"
            path="/products?category=6b2e57cce0d9d0d5741f91b2"
            products={childClothes}
            loading={loadingByType.childClothes}
          />
        </div>
        <SeoContentSection />
      </div>
    </div>
  );
}
