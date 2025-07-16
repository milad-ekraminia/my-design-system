import { Button } from "@/components/ui/button/button";
import { getClassNames } from "@/helpers/get-class-names";

export const ListItem = ({
  isActive,
  itemClickHandler,
}: {
  isActive: boolean;
  itemClickHandler:any;
}) => {
  return (
    <div
      className={getClassNames("list-sidebar__list-item", [
        [isActive, "active"],
      ])}
    >
      <span className="title">BKT8SH6</span>
      <div className="content">
        <div className="content__item">
          <span className="content__item-title">Kesinti ID</span>
          <span className="content__item-value">17639</span>
        </div>

        <div className="content__item">
          <span className="content__item-title">Omp ID</span>
          <span className="content__item-value">17639</span>
        </div>
        <div className="content__item">
          <span className="content__item-title">Gls ID</span>
          <span className="content__item-value">17639</span>
        </div>
        <div className="content__item">
          <span className="content__item-title">Versiyonlar ID</span>
          <span className="content__item-value">17639</span>
        </div>
        <div className="content__item">
          <span className="content__item-title">K. Başlangıç</span>
          <span className="content__item-value">17639</span>
        </div>
      </div>
      <div className="actions">
        <Button variant="primary">Detayı Göster</Button>
        <Button variant="secondary" onClick={itemClickHandler}>
          Ağacı Göster
        </Button>
      </div>
    </div>
  );
};
