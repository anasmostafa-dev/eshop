import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const banners = [
  {
    id: 1,
    image: "/p1.png",
    alt: "تسوق الآن",
    categoryKeyword: null,
  },
  {
    id: 2,
    image: "/p2.png",
    alt: "الإلكترونيات",
    categoryKeyword: "إلكترونيات",
  },
  {
    id: 3,
    image: "/p3.png",
    alt: "الأزياء",
    categoryKeyword: "أزياء الرجال",
  },
];

export default function Slider() {
  const categories = useSelector((state) => state.allCategory.category?.data);

  const plugin = React.useMemo(
    () =>
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    [],
  );

  const getBannerLink = (keyword) => {
    if (!keyword) return "/products";

    const matchedCategory = categories?.find((cat) =>
      cat?.name?.includes(keyword),
    );

    return matchedCategory?._id
      ? `/products?category=${matchedCategory._id}`
      : "/products";
  };

  return (
    <div className="w-full font-sans select-none relative bg-slate-100 overflow-hidden shadow-xs">
      <Carousel
        plugins={[plugin]}
        opts={{
          align: "start",
          loop: true,
          direction: "rtl",
        }}
        className="w-full relative group"
      >
        <CarouselContent className="ml-0">
          {banners.map((banner) => (
            <CarouselItem key={banner.id} className="pl-0">
              <div className="relative w-full aspect-21/9 sm:aspect-25/8 overflow-hidden cursor-pointer bg-slate-100">
                <Link
                  to={getBannerLink(banner.categoryKeyword)}
                  className="block w-full h-full"
                >
                  <img
                    src={banner.image}
                    alt={banner.alt}
                    className="w-full h-full object-fill sm:object-cover"
                    loading="lazy"
                  />
                </Link>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-md z-10 transition-all cursor-pointer opacity-0 group-hover:opacity-100" />
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/90 hover:bg-white text-slate-800 border border-slate-200 shadow-md z-10 transition-all cursor-pointer opacity-0 group-hover:opacity-100" />
      </Carousel>
    </div>
  );
}
