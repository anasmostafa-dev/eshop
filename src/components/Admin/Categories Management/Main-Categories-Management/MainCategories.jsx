import KpiMainCategories from "./KpiMainCategories";
import MainCategoryFilterHeader from "./MainCategoryFilterHeader";
import MainCategoryTable from "./MainCategoryTable";
import MainCategoryModal from "./MainCategoryModal";
import AppPagination from "@/components/Utility/pagination";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import AdminMainCategoriesHook from "@/components/Custom-Hook/Category/AdminMainCategoriesHook";

const MainCategories = () => {
  const [
    searchQuery,
    setSearchQuery,
    isModalOpen,
    selectedCategory,
    loading,
    pageCount,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleDelete,
    page,
    categoriesData,
    setIsModalOpen,
  ] = AdminMainCategoriesHook();

  if (loading)
    return (
      <div class="flex mt-auto mb-auto">
        <LoadingSpinner />
      </div>
    );
  return (
    <div className="">
      <div className="mb-6">
        <h1 className="text-xl font-black text-slate-900">
          إدارة التصنيفات الرئيسية
        </h1>
        <p className="text-xs font-bold text-slate-400 mt-1">
          إدارة الأقسام الرئيسية لمتجرك ومتابعة المنتجات والتصنيفات الفرعية
          المرتبطة
        </p>
      </div>

      <KpiMainCategories />
      <MainCategoryFilterHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCreateModal={handleOpenCreateModal}
        categoriesData={categoriesData}
      />
      <MainCategoryTable onEdit={handleOpenEditModal} onDelete={handleDelete} />

      {pageCount > 1 && (
        <div className="mt-6">
          <AppPagination totalPages={pageCount} />
        </div>
      )}

      <MainCategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedCategory}
        currentPage={page}
        searchQuery={searchQuery}
      />
    </div>
  );
};

export default MainCategories;
