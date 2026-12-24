import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useSearchParams } from "react-router-dom";

export default function AppPagination({ totalPages }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    searchParams.set("page", page);
    setSearchParams(searchParams);
  };

  // حساب بداية ونهاية نطاق الـ 5 صفحات الحالية
  const maxVisiblePages = 5;
  const startPage =
    Math.floor((currentPage - 1) / maxVisiblePages) * maxVisiblePages + 1;
  const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);

  // إنشاء مصفوفة الصفحات الظاهرة فقط (مثلاً من 1 لـ 5، أو من 6 لـ 10)
  const visiblePages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i,
  );

  return (
    <Pagination className="my-5 font-sans">
      <PaginationContent>
        {/* زر السابق */}
        <PaginationItem>
          <PaginationPrevious
            onClick={() => handlePageChange(currentPage - 1)}
            className={
              currentPage === 1
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>

        {/* نقاط الانتقال للمجموعة السابقة */}
        {startPage > 1 && (
          <PaginationItem>
            <PaginationEllipsis
              onClick={() => handlePageChange(startPage - 1)}
              className="cursor-pointer"
            />
          </PaginationItem>
        )}

        {/* عرض الـ 5 صفحات الحالية فقط */}
        {visiblePages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              isActive={currentPage === page}
              onClick={() => handlePageChange(page)}
              className="cursor-pointer"
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* نقاط الانتقال للمجموعة التالية */}
        {endPage < totalPages && (
          <PaginationItem>
            <PaginationEllipsis
              onClick={() => handlePageChange(endPage + 1)}
              className="cursor-pointer"
            />
          </PaginationItem>
        )}

        {/* زر التالي */}
        <PaginationItem>
          <PaginationNext
            onClick={() => handlePageChange(currentPage + 1)}
            className={
              currentPage === totalPages
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
