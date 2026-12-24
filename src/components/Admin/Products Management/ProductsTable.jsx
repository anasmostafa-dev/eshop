import { useState } from "react";
import { MoreVertical, Edit3, Trash2, Star, Copy } from "lucide-react";
import {
  formatCurrency,
  getStockStatus,
} from "@/components/Utils/productHelpers";

const ProductsTable = ({ products, onEdit, onDelete }) => {
  const [activeMenuId, setActiveMenuId] = useState(null);

  const toggleMenu = (id, e) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  return (
    <>
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden relative">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b text-center border-slate-200/80 text-slate-500 font-extrabold uppercase">
                <th className="py-3.5 px-4">صورة المنتج</th>
                <th className="py-3.5 px-4">اسم المنتج</th>
                <th className="py-3.5 px-4">التصنيف الرئيسي</th>
                <th className="py-3.5 px-4">التصنيف الفرعي</th>
                <th className="py-3.5 px-4">البراند</th>
                <th className="py-3.5 px-4">السعر</th>
                <th className="py-3.5 px-4">المخزون</th>
                <th className="py-3.5 px-4">المبيعات</th>
                <th className="py-3.5 px-4">التقييم</th>
                <th className="py-3.5 px-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="py-12 text-center text-slate-400 font-bold"
                  >
                    لا توجد منتجات مطابقة للفلاتر المحددة.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const stock = getStockStatus(product.quantity);

                  return (
                    <tr
                      key={product._id}
                      className="hover:bg-slate-50/80 text-center transition-colors group"
                    >
                      {/* Product Image & Title */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              product.coverImage ||
                              "https://via.placeholder.com/100"
                            }
                            alt={product.title}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                            loading="lazy"
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="min-w-0 max-w-xs">
                          <div className="font-bold text-slate-900 truncate">
                            {product.title}
                          </div>
                        </div>
                      </td>

                      {/* Category & Brand */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-800">
                          {product.category?.name || "بدون"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="text-[11px] text-slate-800 font-bold">
                          {product.subcategory && product.subcategory.length > 0
                            ? product.subcategory
                                .map((item) => item.name)
                                .join(" ، ")
                            : "بدون"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-800">
                          {product.brand?.name || "بدون"}
                        </div>
                      </td>

                      {/* Price & Discount */}
                      <td className="py-3.5 px-4 font-black text-slate-900 dir-ltr text-right">
                        {product.priceAfterDiscount ? (
                          <div>
                            <span className="text-emerald-700">
                              {formatCurrency(product.priceAfterDiscount)}
                            </span>
                            <span className="text-[10px] text-slate-400 line-through block font-medium">
                              {formatCurrency(product.price)}
                            </span>
                          </div>
                        ) : (
                          <span>{formatCurrency(product.price)}</span>
                        )}
                      </td>

                      {/* Stock Status Badge */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${stock.color}`}
                          >
                            {stock.label}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-slate-500">
                          الكمية:{" "}
                          <strong className="text-slate-900 font-mono">
                            {product.quantity}
                          </strong>
                        </span>
                      </td>

                      {/* Sold Units */}
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                        {product.sold || 0} قطعة
                      </td>

                      {/* Ratings */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="font-bold text-slate-900 text-xs">
                            {product.ratingsAvg || 0}
                          </span>
                          <span className="text-[10px] text-slate-400 font-bold">
                            ({product.ratingsQty || 0})
                          </span>
                        </div>
                      </td>

                      {/* Actions 3 Dots Menu */}
                      <td
                        className="py-3.5 px-4 text-center relative"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={(e) => toggleMenu(product._id, e)}
                          className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {activeMenuId === product._id && (
                          <div className="absolute left-4 top-10 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-1 space-y-0.5 text-right font-bold text-slate-700">
                            <button
                              onClick={() => {
                                onEdit(product);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg text-xs transition-colors text-slate-800"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-blue-600" />
                              <span>تعديل المنتج</span>
                            </button>

                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(product._id);
                                alert("تم نسخ معرف المنتج ID!");
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg text-xs transition-colors"
                            >
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>نسخ الـ ID</span>
                            </button>

                            <button
                              onClick={() => {
                                onDelete(product._id);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-rose-50 rounded-lg text-xs transition-colors text-rose-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>حذف المنتج</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ProductsTable;
