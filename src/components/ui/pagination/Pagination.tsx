import { memo } from "react";
import "./pagination.scss";
import { Button } from "../button/Button";
type PaginationProps = {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
};

const MemoPagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      if (start > 2) {
        pageNumbers.push("...");
      }

      for (let i = start; i <= end; i++) {
        pageNumbers.push(i);
      }

      if (end < totalPages - 1) {
        pageNumbers.push("...");
      }

      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  };

  const handlePageChange = (page: number | string) => {
    onPageChange(Number(page));
  };

  return (
    <div className="pagination-container">
      <div className="pagination-wrapper">
        <Button
          variant="secondary"
          disabled={currentPage === 0}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          <span>Geri</span>
        </Button>
        <div className="page-numbers">
          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              className={`page-number ${
                typeof page === "number" && page - 1 === currentPage
                  ? "active"
                  : "hover"
              }`}
              onClick={() =>
                handlePageChange(typeof page === "number" ? page - 1 : page)
              }
            >
              {page}
            </button>
          ))}
        </div>
        <Button
          variant="secondary"
          disabled={currentPage === totalPages - 1}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          <span className="">ileri</span>
        </Button>
      </div>
      <div className="">test</div>
    </div>
  );
};

const Pagination = memo(MemoPagination);

export default Pagination;
