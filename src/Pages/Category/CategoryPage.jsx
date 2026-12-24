import CategoryContainer from "@/components/Category/CategoryContainer";
import CategoryPageHook from "@/components/Custom-Hook/Category/CategoryPageHook";

export default function CategoryPage() {
  const [category, loading, pageCount] = CategoryPageHook();

  return (
    <div class="min-h-167">
      <CategoryContainer
        data={category.data}
        loading={loading}
        totalPages={pageCount}
      />
    </div>
  );
}
