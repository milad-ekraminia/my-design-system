import { CheckIconSvg } from "@/assets/icons/check-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";

import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { getClassNames } from "@/helpers/get-class-names";
import AssignToInterruption from "./assign-to-interruption";
import { UnplannedOutageOperationTooltipText as tooltipText } from "@/helpers/data/outage-tooltips";

interface OperationsProps {
  selectedRows: number[];
  optionsHandler: (type: string, selectedRows?: number[]) => void;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setDrawerValues: React.Dispatch<
    React.SetStateAction<{
      title: string;
      type: string;
      formType: string;
      description?: string;
    }>
  >;
  isDrawerOpen: boolean;
}
const AwaitingOutageOperationContent = ({
  selectedRows,
  optionsHandler,
  setDrawerValues,
  setIsDrawerOpen,
  isDrawerOpen,
}: OperationsProps) => {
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
    <div className="menu-container menu-container-approved">
      <AssignToInterruption
        setDrawerValues={setDrawerValues}
        setIsDrawerOpen={setIsDrawerOpen}
        isDrawerOpen={isDrawerOpen}
        selectedRows={selectedRows}
        tooltipHandler={tooltipHandler}
      />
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
          [selectedRows?.length != 1, "disabled"],
          [selectedRows?.length != 1, "bottom-disabled"],
        ])}
        disabled={selectedRows?.length != 1}
        onClick={() => {
          optionsHandler("data");
        }}
      >
        <div className="menu-item__tooltip-bottom">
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
          [selectedRows?.length != 1, "disabled"],
        ])}
        disabled={selectedRows?.length != 1}
      >
        <div className="menu-item__tooltip">
          <span>İlgili aksiyon sadece tek bir kesinti için yapılabilir. </span>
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
          [selectedRows?.length < 1, "disabled"],
        ])}
        disabled={selectedRows?.length < 1}
        onClick={() => {
          optionsHandler("planned-outage", selectedRows);
        }}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("oneOrTwo")}</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CheckIconSvg stroke="#475467" />
            <span> Planlı Kesintiyi Onayla</span>
          </div>
        </div>
      </button>
    </div>
  );
};

export default AwaitingOutageOperationContent;
