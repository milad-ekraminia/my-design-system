import { AlertSvg } from "@/assets/icons/alert-svg";
import { PinSvg } from "@/assets/icons/pin-svg";
import {
  detailsCompletionData,
  detailsLocationData,
  detailsOutageData,
} from "@/helpers/data/outage";

const DataDetails = () => {
  return (
    <div className="data-details">
      <div className="data-details__item">
        <div className="data-details__item-header">
          <div className="icon">
            <AlertSvg stroke="#1570EF" />
          </div>
          <span className="title">Kesinti Detayları</span>
        </div>
        <div className="data-details__item-body">
          {detailsOutageData?.map((item) => (
            <div className="item" key={item?.id}>
              <span className="title">{item?.title}</span>
              <span className="value">{item?.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="data-details__item">
        <div className="data-details__item-header">
          <div className="icon">
            <PinSvg stroke="#1570EF" />
          </div>
          <span className="title">Kesinti Detayları</span>
        </div>
        <div className="data-details__item-body">
          {detailsLocationData?.map((item) => (
            <div className="item" key={item?.id}>
              <span className="title">{item?.title}</span>
              <span className="value">{item?.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="data-details__item">
        <div className="data-details__item-header">
          <div className="icon">
            <AlertSvg stroke="#1570EF" />
          </div>
          <span className="title">Kesinti Detayları</span>
        </div>
        <div className="data-details__item-body">
          {detailsCompletionData?.map((item) => (
            <div className="item" key={item?.id}>
              <span className="title">{item?.title}</span>
              <span className="value">{item?.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataDetails;
