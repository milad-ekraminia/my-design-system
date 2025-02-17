import Pagination from "@/components/ui/Table/pagination/Pagination";
import "./card-column-wrapper.scss";
interface CardColumnPrps {
  children: React.ReactNode;
  title?: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
export const CardColumnWrapper = ({
  children,
  title,
  currentPage,
  totalPages,
  onPageChange,
}: CardColumnPrps) => {
  return (
    <div className="card-column__wrapper">
      <div className="card-column-body">
        {title && (
          <div className="card-column__title">
            <span>{title}</span>
          </div>
        )}
        <div className="card-column__list">{children}</div>
      </div>
      <div className="card-column__wrapper-footer">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          hasCount={true}
          isFullWidth={false}
        />
      </div>
    </div>
  );
};
