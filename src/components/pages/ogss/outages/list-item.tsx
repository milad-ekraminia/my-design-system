import { Button } from "@/components/ui/button/button";
import { dateFormater } from "@/helpers/format-data";
import { getClassNames } from "@/helpers/get-class-names";
import { setOutageDataForTab } from "@/store/app/outage-tabs-slice";
import { useDispatch } from "react-redux";

export const ListItem = ({ data }: { data: any }) => {
  const dispatch = useDispatch();
  const itemTreeClickHandler = (data: any) => {
    dispatch(
      setOutageDataForTab({
        tabId: data?.id,
        data: {
          outageId: data?.id,
          ompId: data?.ompId,
          requestReason: 1,
          ompName: data?.ompName,
        },
      })
    );
  };
  return (
    <div
      className={getClassNames("list-sidebar__list-item", [[true, "active"]])}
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
          <span className="content__item-value">
            {dateFormater(data?.startDateTime)}
          </span>
        </div>
      </div>
      <div className="actions">
        <Button variant="primary" onClick={() => {}}>
          Detayı Göster
        </Button>
        <Button variant="secondary" onClick={() => itemTreeClickHandler(data)}>
          Ağacı Göster
        </Button>
      </div>
    </div>
  );
};
