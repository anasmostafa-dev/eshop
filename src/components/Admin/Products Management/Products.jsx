import ProductsKPIs from "./ProductsKPIs";
import ProductsFilterHeader from "./ProductsFilterHeader";
import ProductsTable from "./ProductsTable";
import ProductModal from "./ProductModal";
import LoadingSpinner from "@/components/Utility/LoadingSpinner";
import AppPagination from "@/components/Utility/pagination";
import ProductsHook from "@/components/Custom-Hook/Product/ProductsHook";

const Products = () => {
  const [
    isModalOpen,
    filteredProducts,
    handleDelete,
    handleOpenEditModal,
    handleOpenAddModal,
    resetFilters,
    pageCount,
    brands,
    categories,
    loading,
    editingProduct,
    filters,
    products,
    setFilters,
    setIsModalOpen,
    refreshStats,
  ] = ProductsHook();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-slate-900">إدارة المنتجات</h1>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          التحكم ببيانات المنتجات، تحديث أسعار الخصومات والمخزون، وإضافة عناصر
          جديدة
        </p>
      </div>

      {/* KPIs Bar */}
      <ProductsKPIs refreshKey={products?.length ?? 0} />

      {/* Filters Header with Add Button */}
      <ProductsFilterHeader
        filters={filters}
        setFilters={setFilters}
        onReset={resetFilters}
        onOpenAddModal={handleOpenAddModal}
        categories={categories}
        brands={brands}
      />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <ProductsTable
            products={filteredProducts}
            onEdit={handleOpenEditModal}
            onDelete={handleDelete}
          />

          {pageCount > 1 && (
            <div className="mt-6">
              <AppPagination totalPages={pageCount} />
            </div>
          )}
        </>
      )}
      {/* Table */}

      {/* Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={refreshStats}
        initialData={editingProduct}
        categories={categories}
        brands={brands}
      />
    </div>
  );
};

export default Products;
