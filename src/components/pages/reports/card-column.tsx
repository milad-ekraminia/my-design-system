import { Button } from "@/components/ui/button/button";
import "./raporlar-column.scss";
import { CardColumnWrapper } from "@/components/ui/card-column-wrapper/card-column-wrapper";
import { reportsCards } from "@/helpers/data/reports";
export const CardColumn = () => {
  return (
    <div className="reports-card-column">
      <CardColumnWrapper
        title="Rapor Geçmişi"
        currentPage={1}
        totalPages={10}
        onPageChange={() => {}}
      >
        <>
          {reportsCards.map((item) => (
            <div className="card-column__list-item" key={item?.id}>
              <div className="item-rows">
                <div className="item-row">
                  <span className="row-header">Rapor Adı</span>
                  <span className="row-value">{item?.reportName}</span>
                </div>
                <div className="item-row">
                  <span className="row-header">Tarih</span>
                  <span className="row-value">{item?.date}</span>
                </div>
                <div className="item-row">
                  <span className="row-header">Kullanıcı</span>
                  <span className="row-value">{item?.user}</span>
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
        </>
      </CardColumnWrapper>
    </div>
  );
};
