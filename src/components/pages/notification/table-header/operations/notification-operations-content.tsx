import { ArrowUpRight } from "@/assets/icons/arrow-up-right-svg";
import { CursurSwipeLeftSvg } from "@/assets/icons/cursur-swipe-left-svg";
import { CursurSwipeRightSvg } from "@/assets/icons/cursur-swipe-right-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { FlipBackSvg } from "@/assets/icons/flip-back-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { notificationOperationTooltipText as tooltipText } from "@/helpers/data/notification-tooltips";
import { getClassNames } from "@/helpers/get-class-names";
import { NOTIFICATION_OPERATIONS_PERMISSIONS } from "@/helpers/permissions/notification";
import { usePermissions } from "@/hooks/permissions/use-permissions";
interface OperationsProps {
  selectedRows: number[];
  optionsHandler: (type: string) => void;
  data: any;
}
type ConditionTypes = "one" | "oneOrTwo" | "two";

const NotificationOperationsContent = ({
  selectedRows,
  optionsHandler,
  data,
}: OperationsProps) => {
  const { hasPermission } = usePermissions();
  const selectLength = selectedRows?.length;
  const singleNotificationItem = data?.find(
    (item: any) => item.notificationId === selectedRows[0]
  );

  const outageId = () => {
    let outageId = "";
    if (selectedRows.length == 1) {
      outageId = singleNotificationItem?.outageId;
    }
    return outageId;
  };
  const createDeduxtionStatus = () => {
    let status = true;
    selectedRows?.map((row) => {
      const notificationItem = data?.find(
        (item: any) => item?.notificationId === row
      );

      if (
        !!notificationItem?.outageId &&
        notificationItem?.outageStatus != "NotOutageRelated"
      )
        status = false;
      else status = true;
    });

    return status;
  };
  const canCancelNotifications = () => {
    let status = true;
    selectedRows?.map((row) => {
      const notificationItem = data?.find(
        (item: any) => item?.notificationId === row
      );

      if (notificationItem?.statusCode == 6) status = false;
      else status = true;
    });

    return status;
  };

  const tooltipHandler = (condition: ConditionTypes) => {
    if (condition == "one") {
      if (selectLength > 1) {
        return tooltipText.oneSelection.noSelection;
      } else if (selectLength < 1) {
        return tooltipText.oneSelection.multiSelection;
      }
    }
    if (condition == "oneOrTwo") {
      if (selectLength == 0) {
        return tooltipText.singleOrMulti.noSelection;
      }
    }
    if (condition == "two") {
      if (selectLength < 2) {
        return tooltipText.multi.noSelection;
      }
    }
  };
  const canAssignToInterruption = () => {
    let status = true;
    selectedRows?.map((row) => {
      const notificationItem = data?.find(
        (item: any) => item?.notificationId === row
      );

      if (
        !!notificationItem?.outageId &&
        notificationItem?.outageStatus != "NotOutageRelated"
      )
        status = false;
      else status = true;
    });

    return status;
  };
  return (
    <div className="menu-container">
      {hasPermission(
        NOTIFICATION_OPERATIONS_PERMISSIONS.CREATE_OUTAGE_FROM_EXISTING_NOTIFICATIONS
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectLength < 1 || !createDeduxtionStatus(), "disabled"],
            [selectLength < 1 || !createDeduxtionStatus(), "bottom-disabled"],
          ])}
          onClick={() => {
            optionsHandler("Plansız");
          }}
          // disabled={selectLength < 1 || !createDeduxtionStatus()}
        >
          <div className="menu-item__tooltip-bottom">
            <span>
              {tooltipHandler("oneOrTwo") ??
                "Lütfen listeden bir kesintiye Bağlı olmayan bir bildirim seçiniz."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <MinusCalenderSvg stroke="var(--fg-tertiary-600)" />
              <span>Plansız Kesinti Oluştur</span>
            </div>
          </div>
        </button>
      )}

      {hasPermission(
        NOTIFICATION_OPERATIONS_PERMISSIONS.CONNECT_NOTIFICATIONS_TO_MANUAL_OUTAGE
      ) && (
        <button
          className={getClassNames("menu-item", [
            [
              selectLength < 1 ||
                !canAssignToInterruption() ||
                singleNotificationItem?.outageStatus != "NotOutageRelated",
              "disabled",
            ],
            [
              selectLength < 1 ||
                !canAssignToInterruption() ||
                singleNotificationItem?.outageStatus != "NotOutageRelated",

              "bottom-disabled",
            ],
          ])}
          disabled={
            selectLength < 1 ||
            !canAssignToInterruption() ||
            singleNotificationItem?.outageStatus != "NotOutageRelated"
          }
          onClick={() => {
            optionsHandler("ata");
          }}
        >
          <div className="menu-item__tooltip-bottom">
            <span>
              {tooltipHandler("oneOrTwo") ??
                "İlgili aksiyon sadece Bağlı değil statüsünde olan bildirimler için yapılabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <CursurSwipeRightSvg stroke="var(--fg-tertiary-600)" />
              <span>Kesintiye Ata</span>
            </div>
          </div>
        </button>
      )}
      {hasPermission(
        NOTIFICATION_OPERATIONS_PERMISSIONS.DISCONNECT_NOTIFICATIONS_FROM_OUTAGE
      ) && (
        <button
          className={getClassNames("menu-item", [
            [
              selectLength != 1 ||
                !outageId() ||
                singleNotificationItem?.outageStatus != "OutageRelated",
              "disabled",
            ],
          ])}
          disabled={
            selectLength != 1 ||
            !outageId() ||
            singleNotificationItem?.outageStatus != "OutageRelated"
          }
          onClick={() => {
            optionsHandler("ayir");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("one") ??
                "İlgili aksiyon sadece Bağlı durumda olan bildirimler için yapılabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <CursurSwipeLeftSvg />
              <span>Kesintiden Ayır</span>
            </div>
          </div>
        </button>
      )}
      <button
        className={getClassNames("menu-item", [
          // [selectLength == 0, "disabled"],
          [true, "disabled"],
        ])}
        // disabled={selectLength == 0}
        disabled={true}
        onClick={() => {
          optionsHandler("map");
        }}
      >
        <div className="menu-item__tooltip">
          {/* <span>{tooltipHandler("one")} </span> */}
          <span>Bu operasyon ilerleyen versiyonlarda aktif olacaktır. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Bildirimi Haritada Göster</span>
          </div>
        </div>
      </button>
      {hasPermission(
        NOTIFICATION_OPERATIONS_PERMISSIONS.GET_OUTAGE_DETAIL_WITH_OUTAGE_ID
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectLength != 1, "disabled"],
          ])}
          disabled={selectLength != 1}
          onClick={() => {
            optionsHandler("data");
          }}
        >
          <div className="menu-item__tooltip">
            <span>{tooltipHandler("one")} </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <DocumentSvg />
              <span>Bildirimi Detayına Git</span>
            </div>
          </div>
        </button>
      )}
      {selectLength > 0 &&
        canCancelNotifications() &&
        hasPermission(
          NOTIFICATION_OPERATIONS_PERMISSIONS.CANCEL_NOTIFICATIONS
        ) && (
          <button
            className={getClassNames("menu-item", [
              [selectLength < 1 || !canCancelNotifications(), "disabled"],
            ])}
            disabled={selectLength < 1 || !canCancelNotifications()}
            onClick={() => {
              optionsHandler("notif");
            }}
          >
            <div className="menu-item__tooltip">
              <span>
                {tooltipHandler("oneOrTwo") ??
                  "Yalnızca iptal durumunda olmayan bildirimler iptal edilebilir."}{" "}
              </span>
            </div>
            <div className="menu-item-text">
              <div className="menu-item-text-title">
                <FolderCloseSvg />
                <span> Bildirimi İptal Et</span>
              </div>
            </div>
          </button>
        )}

      {selectLength > 0 && !canCancelNotifications() && (
        <button
          className={getClassNames("menu-item", [
            [selectLength < 1 || canCancelNotifications(), "disabled"],
          ])}
          disabled={selectLength < 1 || canCancelNotifications()}
          onClick={() => {
            optionsHandler("unCancelNotification");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("oneOrTwo") ??
                "Yalnizca iptal durumunda olan bildirimler geri alınabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <FlipBackSvg />
              <span> Bildirimi İptalden Geri Al</span>
            </div>
          </div>
        </button>
      )}
      <button
        className={getClassNames("menu-item", [
          [selectLength != 1, "disabled"],
        ])}
        disabled={selectLength != 1}
        onClick={() => {
          optionsHandler("forward");
        }}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("one")} </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <ArrowUpRight />
            <span> Bildirimi Farklı Birime Yönlendir</span>
          </div>
        </div>
      </button>
    </div>
  );
};

export default NotificationOperationsContent;
