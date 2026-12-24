import BrandContainer from "@/components/Brand/BrandContainer";
import BrandPageHook from "@/components/Custom-Hook/Brand/BrandPageHook";

export default function BrandPage() {
  const [brand, loading, pageCount] = BrandPageHook();
  return (
    <div class="min-h-167">
      <BrandContainer brand={brand} loading={loading} totalPages={pageCount} />
    </div>
  );
}
