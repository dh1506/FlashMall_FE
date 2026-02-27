import React from "react";
import {
  Pagination as ShadcnPagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination"; // Adjust path based on project structure

/**
 * Props cho component Pagination.
 */
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * Component Pagination hiển thị các nút phân trang để điều hướng giữa các trang.
 *
 * @param props - Các thuộc tính của component.
 * @param props.currentPage - Trang hiện tại.
 * @param props.totalPages - Tổng số trang.
 * @param props.onPageChange - Hàm xử lý khi thay đổi trang.
 * @returns JSX.Element Các nút phân trang.
 */
const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <ShadcnPagination>
      <PaginationContent className="flex justify-center my-4">
        <PaginationItem>
          <PaginationPrevious
            onClick={() => onPageChange(currentPage - 1)}
            className={`mx-1.5 text-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 ${
              currentPage === 1 ? "pointer-events-none opacity-50" : ""
            }`}
            aria-label="Trang trước"
            aria-disabled={currentPage === 1}
          />
        </PaginationItem>
        {pageNumbers.map((number) => (
          <PaginationItem key={number}>
            <PaginationLink
              onClick={() => onPageChange(number)}
              isActive={number === currentPage}
              className={`mx-1.5 text-gray-700 ${
                number === currentPage
                  ? "bg-gray-700 text-white"
                  : "bg-white hover:bg-gray-300 hover:text-black"
              } transition-colors duration-300`}
              aria-label={`Trang ${number}`}
              aria-current={number === currentPage ? "page" : undefined}
            >
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            onClick={() => onPageChange(currentPage + 1)}
            className={`mx-1.5 text-gray-700 hover:bg-gray-300 hover:text-black transition-colors duration-300 ${
              currentPage === totalPages ? "pointer-events-none opacity-50" : ""
            }`}
            aria-label="Trang sau"
            aria-disabled={currentPage === totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </ShadcnPagination>
  );
};

export default Pagination;
