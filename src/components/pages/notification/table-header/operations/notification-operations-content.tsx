import { ArrowUpRight } from "@/assets/icons/arrow-up-right-svg";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { CursurSwipeLeftSvg } from "@/assets/icons/cursur-swipe-left-svg";
import { CursurSwipeRightSvg } from "@/assets/icons/cursur-swipe-right-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { NoPowerSvg } from "@/assets/icons/no-power-svg";
import { getClassNames } from "@/helpers/get-class-names";
interface OperationsProps {
  selectedRows: number[];
  isDropdownOpen: boolean;
  optionsHandler: (type: string) => void;
  toggleDropdown: () => void;
  data: any;
}
const NotificationOperationsContent = ({
  selectedRows,
  isDropdownOpen,
  optionsHandler,
  toggleDropdown,
  data,
}: OperationsProps) => {
  const IsMultiple = selectedRows?.length > 1;
  const outageId = () => {
    let outageId = "";
    if (selectedRows.length == 1) {
      outageId = data?.find(
        (item: any) => item.notificationID === selectedRows[0]
      )?.outageID;
    }
    return outageId;
  };
  const createDeduxtionStatus = () => {
    let status = true;
    selectedRows?.map((row) => {
      const isZero = data?.find(
        (item: any) => item.notificationID === row
      )?.outageID;
      if (isZero == 0) status = true;
      else status = false;
    });

    return status;
  };
  return (
    <div className="menu-container">
      <button className="menu-item">
        <div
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
        </div>
        {isDropdownOpen && (
          <div className="dropdown">
            <button
              className={getClassNames("dropdown-item", [
                [
                  selectedRows?.length < 1 || !createDeduxtionStatus(),
                  "disabled",
                ],
              ])}
              onClick={() => {
                optionsHandler("Plansız");
              }}
              // disabled={selectedRows?.length < 1 || !createDeduxtionStatus()}
            >
              <div className="menu-item__tooltip">
                <span>
                  {!createDeduxtionStatus()
                    ? "Kesintiye bağlı olan bir bildirim için işlem yapılamaz."
                    : "İlgili aksiyon sadece tek bir kesinti için yapılabilir."}
                </span>
              </div>
              <div className="menu-item-text-title">
                <MinusCalenderSvg />
                <span>Plansız Kesinti Oluştur</span>
              </div>
            </button>
          </div>
        )}
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1 || !!outageId(), "disabled"],
        ])}
        disabled={selectedRows?.length != 1 || !!outageId()}
        onClick={() => {
          optionsHandler("ata");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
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
          [selectedRows?.length != 1 || !outageId(), "disabled"],
        ])}
        disabled={selectedRows?.length != 1 || !outageId()}
        onClick={() => {
          optionsHandler("ayir");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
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
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
        onClick={() => {
          optionsHandler("map");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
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
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("data");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />
            <span>Bildirimi Detayına Git</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
        onClick={() => {
          optionsHandler("notif");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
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
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={IsMultiple}
        onClick={() => {
          optionsHandler("forward");
        }}
      >
        {" "}
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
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
