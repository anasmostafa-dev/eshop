import ReviewContainer from "@/components/Review/ReviewContainer";
import ReviewHeader from "@/components/Review/ReviewHeader";
import ReviewSideFilters from "@/components/Review/ReviewSideFilters";
import ReviewSortBar from "@/components/Review/ReviewSortBar";
import { useState, useMemo } from "react";

const mockAllReviews = [
  {
    id: 1,
    productId: "p1",
    productName: "سامسونج جالاكسي A07 - 64GB",
    productImage: "https://via.placeholder.com/100",
    user: "أحمد مصطفى",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
    rating: 5,
    date: "2026-09-10",
    verified: true,
    hasImages: true,
    images: ["https://via.placeholder.com/300"],
    tags: ["الجودة", "التوصيل"],
    comment:
      "هاتف ممتاز جداً مقابل السعر، خامات التصنيع ممتازة والبطارية تدوم لأكثر من يوم عمل كامل.",
    helpfulCount: 24,
  },
  {
    id: 2,
    productId: "p2",
    productName: "آبل آيفون 17 برو ماكس - 256GB",
    productImage: "https://via.placeholder.com/100",
    user: "سارة علي",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    rating: 4,
    date: "2026-09-08",
    verified: true,
    hasImages: false,
    images: [],
    tags: ["الكاميرا", "الشاشة"],
    comment:
      "الشاشة ممتازة وألوانها مشبعة جداً، ولكن السعر مرتفع قليلاً مقارنة بالإصدار السابق.",
    helpfulCount: 12,
  },
  {
    id: 3,
    productId: "p1",
    productName: "سامسونج جالاكسي A07 - 64GB",
    productImage: "https://via.placeholder.com/100",
    user: "محمود عبد العزيز",
    avatar:
      "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80",
    rating: 2,
    date: "2026-09-01",
    verified: false,
    hasImages: false,
    images: [],
    tags: ["الشحن"],
    comment:
      "التوصيل تأخر يومين عن الموعد المحدد والعلبة كانت بها صدمة خفيفة من الجانب.",
    helpfulCount: 3,
  },
];

const tagsList = [
  "الكل",
  "الجودة",
  "التوصيل",
  "السعر",
  "الكاميرا",
  "البطارية",
  "الشاشة",
  "الشحن",
];

const ReviewsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRating, setSelectedRating] = useState("all");
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [onlyWithImages, setOnlyWithImages] = useState(false);
  const [selectedTag, setSelectedTag] = useState("الكل");
  const [sortBy, setSortBy] = useState("newest");

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedRating("all");
    setOnlyVerified(false);
    setOnlyWithImages(false);
    setSelectedTag("الكل");
    setSortBy("newest");
  };

  const filteredReviews = useMemo(() => {
    return mockAllReviews
      .filter((rev) => {
        const matchesSearch =
          rev.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
          rev.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
          rev.productName.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesRating =
          selectedRating === "all" || rev.rating === Number(selectedRating);

        const matchesVerified = !onlyVerified || rev.verified;
        const matchesImages = !onlyWithImages || rev.hasImages;
        const matchesTag =
          selectedTag === "الكل" || rev.tags.includes(selectedTag);

        return (
          matchesSearch &&
          matchesRating &&
          matchesVerified &&
          matchesImages &&
          matchesTag
        );
      })
      .sort((a, b) => {
        if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
        if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
        if (sortBy === "highest") return b.rating - a.rating;
        if (sortBy === "lowest") return a.rating - b.rating;
        if (sortBy === "most_helpful") return b.helpfulCount - a.helpfulCount;
        return 0;
      });
  }, [
    searchTerm,
    selectedRating,
    onlyVerified,
    onlyWithImages,
    selectedTag,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 text-right font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <ReviewHeader onResetFilters={resetFilters} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ReviewSideFilters
            filteredCount={filteredReviews.length}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedRating={selectedRating}
            setSelectedRating={setSelectedRating}
            onlyVerified={onlyVerified}
            setOnlyVerified={setOnlyVerified}
            onlyWithImages={onlyWithImages}
            setOnlyWithImages={setOnlyWithImages}
            selectedTag={selectedTag}
            setSelectedTag={setSelectedTag}
            tagsList={tagsList}
          />

          <div className="lg:col-span-8 space-y-4">
            <ReviewSortBar
              filteredCount={filteredReviews.length}
              totalCount={mockAllReviews.length}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            <ReviewContainer reviews={filteredReviews} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
