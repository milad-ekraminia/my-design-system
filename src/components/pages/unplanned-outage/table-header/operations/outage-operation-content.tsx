import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { FolderArchiveSvg } from "@/assets/icons/folder-archive-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { getClassNames } from "@/helpers/get-class-names";
import AssignToInterruption from "./assign-to-interruption";
import CreateLevel from "./create-level";
import { OutageEnergySvg } from "@/assets/icons/outage-energy-svg";
import { UnplannedOutageOperationTooltipText as tooltipText } from "@/helpers/data/outage-tooltips";

interface OperationsProps {
  selectedRows: number[];
  optionsHandler: (type: string, selectedRows?: number[]) => void;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setTableDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setDrawerValues: React.Dispatch<
    React.SetStateAction<{
      title: string;
      type: string;
      formType: string;
      description?: string;
    }>
  >;
  isDrawerOpen: boolean;
  tableDrawer: boolean;
  outageData: any;
}
const OutageOperationContent = ({
  selectedRows,
  optionsHandler,
  setDrawerValues,
  setIsDrawerOpen,
  isDrawerOpen,
  setTableDrawer,
  tableDrawer,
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
    <div className="menu-container">
      <AssignToInterruption
        setDrawerValues={setDrawerValues}
        setIsDrawerOpen={setIsDrawerOpen}
        isDrawerOpen={isDrawerOpen}
        selectedRows={selectedRows}
        tooltipHandler={tooltipHandler}
      />
      <button
        className={getClassNames("menu-item", [
          [selectLength != 1, "disabled"],
        ])}
        disabled={selectLength != 1}
        onClick={() => {
          optionsHandler("tree");
        }}
      >
        <div className="menu-item__tooltip">
          <span>{tooltipHandler("one")}</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <NetworkSvg stroke="#475467" />
            <span>Kesintiyi Ağaçta Göster</span>
          </div>
        </div>
      </button>
      <CreateLevel
        selectedRows={selectedRows}
        setTableDrawer={setTableDrawer}
        tableDrawer={tableDrawer}
        tooltipHandler={tooltipHandler}
      />
      <button
        className={getClassNames("menu-item", [
          [
            selectLength != 1 ||
              !chosenData?.outageId ||
              chosenData?.outageStatus != 1,
            "disabled",
          ],
        ])}
        disabled={
          selectLength != 1 ||
          !chosenData?.outageId ||
          chosenData?.outageStatus != 1
        }
        onClick={() => {
          optionsHandler("energy");
        }}
      >
        <div className="menu-item__tooltip">
       
            <span>
              {tooltipHandler("one") ??
                "İlgili aksiyon sadece açık kesintiler için yapılabilir."}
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
          [selectLength != 1, "disabled"],
        ])}
        disabled={selectLength != 1}
        onClick={() => {
          optionsHandler("data");
        }}
      >
        <div className="menu-item__tooltip">
          <span> {tooltipHandler("one")} </span>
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
          [selectLength != 1, "disabled"],
        ])}
        disabled={selectLength != 1}
      >
        <div className="menu-item__tooltip">
          <span> {tooltipHandler("one")} </span>{" "}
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
          [selectLength < 1 || chosenData?.outageStatus == 8, "disabled"],
        ])}
        disabled={selectLength < 1 || chosenData?.outageStatus == 8}
        onClick={() => {
          optionsHandler("cancel-notif", selectedRows);
        }}
      >
        <div className="menu-item__tooltip">
          <span>
            {tooltipHandler("oneOrTwo") ??
              "İptal edildi durumu dışındaki kesintiler için işlem yapılabilir."}
          </span>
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
          [selectLength < 1 || chosenData?.outageStatus != 3, "disabled"],
        ])}
        disabled={selectLength < 1}
        onClick={() => {
          optionsHandler("archive-notif");
        }}
      >
        <div className="menu-item__tooltip">
          <span>
            {tooltipHandler("oneOrTwo") ??
              "İlgili aksiyon yalnızca kapalı kesintiler için yapılabilir."}
          </span>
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

export default OutageOperationContent;
