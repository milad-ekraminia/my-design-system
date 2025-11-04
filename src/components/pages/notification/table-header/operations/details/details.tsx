import { AlertSvg } from "@/assets/icons/alert-svg";
import { PinSvg } from "@/assets/icons/pin-svg";
import { SourceSystems } from "@/definitions/enum";
import {
  notificationDetailsData,
  notificationDetailsLocationData,
} from "@/helpers/data/notification";
import { useTranslation } from "react-i18next";
import { DetailTableLog } from "./detail-table-log";
import { NotificationItemType } from "@/types/components/pages/notification";
import { useNotificationDetail } from "@/hooks/notifications/use-notification-detail";
import { Loader } from "@/components/ui/loader/loader";
interface DetailsProps {
  notificationId: number;
}
const Details = ({ notificationId }: DetailsProps) => {
  const { t } = useTranslation();
  const { data, isLoading, isPending } = useNotificationDetail({
    notificationId,
  });
  return (
    <div className="data-details">
      {isLoading || isPending ? (
        <Loader />
      ) : (
        <>
          {" "}
          <div className="data-details__item">
            <div className="data-details__item-header">
              <div className="icon">
                <AlertSvg stroke="#1570EF" />
              </div>
              <span className="title">Detay bilgisi</span>
            </div>
            <div className="data-details__item-body">
              {notificationDetailsData?.map((item) => {
                const key = item?.value as
                  | keyof NotificationItemType
                  | undefined;
                let returnedValue = key ? data?.[key] : undefined;
                if (returnedValue) {
                  if (item?.value === "sourceName") {
                    returnedValue =
                      SourceSystems[
                        returnedValue as unknown as keyof typeof SourceSystems
                      ];
                  }
                }
                return (
                  <div className="item" key={item?.id}>
                    <span className="title">{item?.title}</span>
                    <span>
                      {t(`Enum.${String(returnedValue)}`, {
                        defaultValue: returnedValue ?? "-",
                      })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="data-details__item">
            <div className="data-details__item-header">
              <div className="icon">
                <PinSvg stroke="#1570EF" />
              </div>
              <span className="title">Lokasyon Detaylar</span>
            </div>
            <div className="data-details__item-body">
              {notificationDetailsLocationData?.map((item) => {
                const key = item?.value as
                  | keyof NotificationItemType
                  | undefined;
                const value = key ? data?.[key] : undefined;
                return (
                  <div className="item" key={item?.id}>
                    <span className="title">{item?.title}</span>
                    <span className="value">{value ?? "-"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
      <div className="notification-detail-table">
        <DetailTableLog notificationId={notificationId} />
      </div>
    </div>
  );
};

export default Details;
