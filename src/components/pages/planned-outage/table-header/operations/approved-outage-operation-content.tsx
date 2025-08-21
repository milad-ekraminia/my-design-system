import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { EmailSvg } from "@/assets/icons/email-svg";
import { FolderArchiveSvg } from "@/assets/icons/folder-archive-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { OutageEnergySvg } from "@/assets/icons/outage-energy-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { UnplannedOutageOperationTooltipText as tooltipText } from "@/helpers/data/outage-tooltips";

interface OperationsProps {
  selectedRows: number[];
  optionsHandler: (type: string, selectedRows?: number[]) => void;
  outageData: any;
}
const ApprovedOutageOperationContent = ({
  selectedRows,
  optionsHandler,
  outageData,
}: OperationsProps) => {
  const chosenData = outageData?.find(
    (item: any) => selectedRows[0] == item.outageId
  );
  const selectLength = selectedRows?.length;

  const tooltipHandler = (condition: any) => {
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
    if (condition == "zero") {
      if (selectLength < 2) {
        return tooltipText.noSelection.content;
      }
    }
  };
  return (
    <div className="menu-container menu-container-approved ">
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "bottom-disabled"],
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("tree");
        }}
      >
        <div className="menu-item__tooltip-bottom">
          <span>{tooltipHandler("one")}</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <NetworkSvg stroke="#475467" />
            <span>Kesintiyi Ağaçta Göster</span>
          </div>
        </div>
      </button>

      <button
        className={getClassNames("menu-item", [
          [
            selectedRows?.length != 1 || chosenData?.outageStatus != 3,
            "bottom-disabled",
          ],
          [
            selectedRows?.length != 1 || chosenData?.outageStatus != 3,
            "disabled",
          ],
        ])}
        disabled={selectedRows?.length != 1 || chosenData?.outageStatus !== 3}
        onClick={() => {
          optionsHandler("energy");
        }}
      >
        <div className="menu-item__tooltip-bottom">
          <span>
            {tooltipHandler("one") ??
              "İlgili aksiyon sadece planlı kesinti devam ederken yapılabilir."}
          </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <OutageEnergySvg />
            <span> Kesintiye Enerji Ver</span>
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
          <span>{tooltipHandler("one")}</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <DocumentSvg />
            <span>Kesintinin Detayına Git</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length == 0, "disabled"],
        ])}
        disabled={selectedRows?.length == 0}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("one")}</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Kesintiyi Haritada Göster</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length < 1, "disabled"],
        ])}
        disabled={selectedRows?.length < 1}
        onClick={() => {
          optionsHandler("cancel-notif", selectedRows);
        }}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("oneOrTwo")}</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Kesintiyi İptal Et</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("sms");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EmailSvg />
            <span> Manuel SMS Gönder</span>
          </div>
        </div>
      </button>
      <button
        className={getClassNames("menu-item", [
          [selectedRows?.length < 1, "disabled"],
        ])}
        disabled={selectedRows?.length < 1}
        onClick={() => {
          optionsHandler("archive-notif");
        }}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <FolderArchiveSvg />
            <span> Kesintiyi Arşivle</span>
          </div>
        </div>
      </button>
    </div>
  );
};

export default ApprovedOutageOperationContent;
