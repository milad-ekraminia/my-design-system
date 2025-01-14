import { Button } from "@/components/ui/button/button";
import Pagination from "@/components/ui/pagination/Pagination";
import "./raporlar.scss";
export const CardColumn = () => {
  return (
    <div className="card-column__wrapper">
      <div className="card-column-body">
        <div className="card-column__title">
          <span>Rapor Geçmişi</span>
        </div>
        <div className="card-column__list">
          {[1, 2, 3, 4].map((item) => (
            <div className="card-column__list-item" key={item}>
              <div className="item-rows">
                <div className="item-row">
                  <span className="row-header">Rapor Adı</span>
                  <span className="row-value">
                    Uzun Süreli Kesinti Tazminat
                  </span>
                </div>
                <div className="item-row">
                  <span className="row-header">Rapor Adı</span>
                  <span className="row-value">
                    Uzun Süreli Kesinti Tazminat
                  </span>
                </div>
                <div className="item-row">
                  <span className="row-header">Rapor Adı</span>
                  <span className="row-value">
                    Uzun Süreli Kesinti Tazminat
                  </span>
                </div>
              </div>
              <div className="handlers">
                <Button variant="primary">
                  <span className="">Tarih Değiştir</span>
                </Button>
                <Button variant="secondary">
                  <span className="">Oluştur</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card-column__wrapper-footer">
        <Pagination
          currentPage={1}
          totalPages={5}
          onPageChange={() => {}}
          hasCount={true}
          isFullWidth={false}
        />
      </div>
    </div>
  );
};
