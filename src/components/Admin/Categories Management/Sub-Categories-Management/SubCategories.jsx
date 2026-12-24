import KpiSubCategories from "./KpiSubCategories";
import SubCategoryFilterHeader from "./SubCategoryFilterHeader";
import SubCategoryTable from "./SubCategoryTable";
import SubCategoryModal from "./SubCategoryModal";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import AppPagination from "@/components/Utility/pagination";
import SubCategoriesHook from "@/components/Custom-Hook/SubCategory/SubCategoriesHook";

const SubCategories = () => {
  const [
    searchQuery,
    setSearchQuery,
    selectedMainCategory,
    setSelectedMainCategory,
    isModalOpen,
    selectedSubCategory,
    loading,
    categoriesData,
    pageCount,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseModal,
    handleDelete,
    filteredSubCategories,
    page,
  ] = SubCategoriesHook();

  return (
    <div className="min-h-screen">
      <div className="mb-6">
        <h1 className="text-xl font-black text-slate-900">
          إدارة التصنيفات الفرعية
        </h1>
        <p className="text-xs font-bold text-slate-400 mt-1">
          إدارة الأقسام الفرعية وربطها بالتصنيفات الرئيسية ومتابعة منتجاتها
        </p>
      </div>

      <KpiSubCategories />
      <SubCategoryFilterHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedMainCategory={selectedMainCategory}
        onMainCategoryChange={setSelectedMainCategory}
        mainCategories={categoriesData}
        onOpenCreateModal={handleOpenCreateModal}
      />
      {loading ? (
        <div className="py-16 flex justify-center items-center bg-white rounded-2xl border border-slate-200/80">
          <LoadingSpinner />
        </div>
      ) : (
        <SubCategoryTable
          subCategories={filteredSubCategories}
          onEdit={handleOpenEditModal}
          onDelete={handleDelete}
        />
      )}

      {pageCount > 1 && (
        <div className="mt-6">
          <AppPagination totalPages={pageCount} />
        </div>
      )}

      <SubCategoryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        initialData={selectedSubCategory}
        mainCategories={categoriesData}
        page={page}
        searchQuery={searchQuery}
      />
    </div>
  );
};

export default SubCategories;
