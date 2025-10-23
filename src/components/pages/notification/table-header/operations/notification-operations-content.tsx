import { ArrowUpRight } from "@/assets/icons/arrow-up-right-svg";
import { CursurSwipeLeftSvg } from "@/assets/icons/cursur-swipe-left-svg";
import { CursurSwipeRightSvg } from "@/assets/icons/cursur-swipe-right-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { notificationOperationTooltipText as tooltipText } from "@/helpers/data/notification-tooltips";
import { getClassNames } from "@/helpers/get-class-names";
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
  const selectLength = selectedRows?.length;
  const IsMultiple = selectLength > 1;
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
      console.log(
        "🚀 ~ createDeduxtionStatus ~ notificationItem:",
        notificationItem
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

  return (
    <div className="menu-container">
      {/* <div className="menu-item"> */}
      {/* <div
          className={`menu-item-text ${isDropdownOpen ? "active" : ""}`}
          onClick={toggleDropdown}
        >
          <div className="menu-item-text-title">
            <NoPowerSvg />
            <span>Kesinti Oluştur</span>
          </div>
          <span className={`icon ${isDropdownOpen ? "open" : ""}`}>
            <ChevronDownSvg />
          </span>
        </div> */}
      {/* {isDropdownOpen && ( */}
      {/* <div className="dropdown"> */}
      <button
        className={getClassNames("menu-item", [
          [selectLength < 1 || !createDeduxtionStatus(), "disabled"],
          [selectLength < 1 || !createDeduxtionStatus(), "bottom-disabled"],
        ])}
        onClick={() => {
          optionsHandler("Plansız");
        }}
        disabled={selectLength < 1 || !createDeduxtionStatus()}
      >
        <div className="menu-item__tooltip-bottom">
          <span>
            {tooltipHandler("oneOrTwo") ??
              "Lütfen listeden bir kesintiye Bağlı olmayan bir bildirim seçiniz."}
          </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <MinusCalenderSvg />
            <span>Plansız Kesinti Oluştur</span>
          </div>
        </div>
      </button>
      {/* </div> */}

      {/* </div> */}
      <button
        className={getClassNames("menu-item", [
          [
            selectLength != 1 ||
              !!outageId() ||
              singleNotificationItem?.outageStatus != "NotOutageRelated",
            "disabled",
          ],
          [
            selectLength != 1 ||
              !!outageId() ||
              singleNotificationItem?.outageStatus != "NotOutageRelated",

            "bottom-disabled",
          ],
        ])}
        disabled={
          selectLength != 1 ||
          !!outageId() ||
          singleNotificationItem?.outageStatus != "NotOutageRelated"
        }
        onClick={() => {
          optionsHandler("ata");
        }}
      >
        <div className="menu-item__tooltip-bottom">
          <span>
            {tooltipHandler("one") ??
              "İlgili aksiyon sadece Bağlı değil statüsünde olan bildirimler için yapılabilir."}
          </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CursurSwipeRightSvg />
            <span>Kesintiye Ata</span>
          </div>
        </div>
      </button>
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
      <button
        className={getClassNames("menu-item", [
          [selectLength == 0, "disabled"],
        ])}
        disabled={selectLength == 0}
        onClick={() => {
          optionsHandler("map");
        }}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("one")} </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Bildirimi Haritada Göster</span>
          </div>
        </div>
      </button>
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
      <button
        className={getClassNames("menu-item", [[selectLength < 1, "disabled"]])}
        disabled={selectLength < 1}
        onClick={() => {
          optionsHandler("notif");
        }}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("oneOrTwo")} </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Bildirimi İptal Et</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectLength != 1, "disabled"],
        ])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("forward");
        }}
      >
        {" "}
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
