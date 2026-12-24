import KpiBrands from "./KpiBrands";
import BrandFilterHeader from "./BrandFilterHeader";
import BrandTable from "./BrandTable";
import BrandModal from "./BrandModal";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import AppPagination from "@/components/Utility/pagination";
import AdminBrandHook from "@/components/Custom-Hook/Brand/AdminBrandHook";

const Brands = () => {
  const [
    selectedBrand,
    searchQuery,
    setSearchQuery,
    handleDeleteBrand,
    isModalOpen,
    loading,
    pageCount,
    handleOpenCreateModal,
    handleOpenEditModal,
    setIsModalOpen,
    brandsData,
  ] = AdminBrandHook();

  if (loading) {
    return (
      <div>
        <LoadingSpinner />
      </div>
    );
  }
  return (
    <div className=" min-h-screen">
      <div className="mb-6">
        <h1 className="text-xl font-black text-slate-900">إدارة البراندات</h1>
        <p className="text-xs font-bold text-slate-400 mt-1">
          إدارة العلامات التجارية وتتبع منتجاتها ومبيعاتها ومراقبة أدائها
        </p>
      </div>

      <KpiBrands />

      <BrandFilterHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCreateModal={handleOpenCreateModal}
      />

      <BrandTable
        brands={brandsData}
        loading={loading}
        onEdit={handleOpenEditModal}
        onDelete={handleDeleteBrand}
      />

      {pageCount > 1 && (
        <div className="mt-6">
          <AppPagination totalPages={pageCount} />
        </div>
      )}

      <BrandModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedBrand}
        searchQuery={searchQuery}
      />
    </div>
  );
};

export default Brands;
