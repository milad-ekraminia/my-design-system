import { Button } from "@/components/ui/button/button";
import { getClassNames } from "@/helpers/get-class-names";
import { setOutageDataForTab } from "@/store/app/outage-tabs-slice";
import { useDispatch } from "react-redux";

export const ListItem = ({
  isActive,
  itemClickHandler,
  data,
}: {
  isActive: boolean;
  itemClickHandler: any;
  data: any;
}) => {
  console.log("🚀 ~ data:", data);
  const dispatch = useDispatch();
  const itemTreeClickHandler = (data: any) => {
    dispatch(
      setOutageDataForTab({
        tabId: `${data?.id}-${data?.ompName}`,
        data: {
          outageId: data?.id,
          ompId: data?.ompId,
          requestReason: data?.requestReason,
        },
      })
    );
  };
  return (
    <div
      className={getClassNames("list-sidebar__list-item", [
        [isActive, "active"],
      ])}
      key={data.id}
    >
      <span className="title">{data?.ompName}</span>
      <div className="content">
        <div className="content__item">
          <span className="content__item-title">Kesinti ID</span>
          <span className="content__item-value">{data?.id}</span>
        </div>

        <div className="content__item">
          <span className="content__item-title">Omp ID</span>
          <span className="content__item-value">{data?.ompId}</span>
        </div>
        <div className="content__item">
          <span className="content__item-title">Gls ID</span>
          <span className="content__item-value">{data?.gisId}</span>
        </div>
        <div className="content__item">
          <span className="content__item-title">Versiyonlar ID</span>
          <span className="content__item-value">{data?.versionId}</span>
        </div>
        <div className="content__item">
          <span className="content__item-title">K. Başlangıç</span>
          <span className="content__item-value">{data?.startDateTime}</span>
        </div>
      </div>
      <div className="actions">
        <Button variant="primary" onClick={() => itemClickHandler(data.id)}>
          Detayı Göster
        </Button>
        <Button variant="secondary" onClick={() => itemTreeClickHandler(data)}>
          Ağacı Göster
        </Button>
      </div>
    </div>
  );
};
