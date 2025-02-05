import { Button } from "@/components/ui/button/button";
import "./raporlar-column.scss";
import { CardColumnWrapper } from "@/components/ui/card-column-wrapper/card-column-wrapper";
export const CardColumn = () => {
  return (
    <div className="raporlar-card-column">
      <CardColumnWrapper
        title="Rapor Geçmişi"
        currentPage={1}
        totalPages={10}
        onPageChange={() => {}}
      >
        <>
          {[1, 2].map((item) => (
            <div className="card-column__list-item" key={item}>
              <div className="item-rows">
                <div className="item-row">
                  <span className="row-header">Rapor Adı</span>
                  <span className="row-value">
                    Uzun Süreli Kesinti Tazminat
                  </span>
                </div>
                <div className="item-row">
                  <span className="row-header">Tarih</span>
                  <span className="row-value">19.12.2023 - 20.12.2023</span>
                </div>
                <div className="item-row">
                  <span className="row-header">Kullanıcı</span>
                  <span className="row-value">Ali Veli</span>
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
