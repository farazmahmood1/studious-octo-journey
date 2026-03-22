import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

// Pagination Component
const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage = 10,
  totalItems = 0,
}) => {
  const getVisiblePages = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages;
  };

  // Calculate showing text
  const getShowingText = () => {
    if (totalItems === 0) return "Showing 0 items";

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    return `Showing ${startItem}-${endItem} from ${totalItems}`;
  };

  return (
    <div className="flex flex-col md:flex-row gap-2 items-center justify-between mt-6">
      {/* Showing text */}
      <div className="text-sm text-brand-text-muted">{getShowingText()}</div>

      {/* Pagination controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="bg-[#EBFAFF] p-3 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          <ChevronLeft className="w-4 h-4 " fill="#0499CB" color="#0499CB" />
        </button>

        {getVisiblePages().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === "number" && onPageChange(page)}
            disabled={page === "..."}
            className={cn(
              "w-10 h-10 rounded-md border text-sm font-medium bg-[#EBFAFF]",
              page === currentPage
                ? "bg-brand-hyperlink text-white border-brand-hyperlink"
                : "border-gray-300 hover:bg-gray-50 text-brand-hyperlink",
              page === "..." && "cursor-default hover:bg-transparent"
            )}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="bg-[#EBFAFF] p-3 rounded-md border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
        >
          <ChevronRight className="w-4 h-4" fill="#0499CB" color="#0499CB" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
