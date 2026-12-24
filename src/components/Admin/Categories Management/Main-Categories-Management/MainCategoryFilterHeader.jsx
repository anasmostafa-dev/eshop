import { Search, Plus, Download } from "lucide-react";
import * as XLSX from "xlsx";
const MainCategoryFilterHeader = ({
  searchQuery,
  onSearchChange,
  onOpenCreateModal,
  categoriesData,
}) => {
  const handleExport = () => {
    const dataToExport = categoriesData.map((item, index) => ({
      "#": index + 1,
      "اسم التصنيف الرئيسي": item.name,
      "تاريخ الإضافة": new Date(item.createdAt).toLocaleDateString("ar-EG"),
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "التصنيفات الرئيسية");
    XLSX.writeFile(workbook, "Main_Categories.xlsx");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 mb-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="relative w-full sm:w-80">
        <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="بحث في التصنيفات..."
          className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
        />
      </div>

      <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
        <button
          onClick={handleExport}
          type="button"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          تصدير
        </button>

        <button
          type="button"
          onClick={onOpenCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          أضف تصنيف جديد
        </button>
      </div>
    </div>
  );
};

export default MainCategoryFilterHeader;
