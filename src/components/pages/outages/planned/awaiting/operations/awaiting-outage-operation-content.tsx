import { CheckIconSvg } from "@/assets/icons/check-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";

import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { tooltipHandler } from "@/helpers/outage-tooltip-handler";
import AssignToInterruption from "../../shared/operations/assign-to-interruption";
import { usePermissions } from "@/hooks/permissions/use-permissions";
import { PLANNED_WAITING_OUTAGES_OPERATIONS_PERMISSIONS } from "@/helpers/permissions/outages/planned";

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
  const { hasPermission } = usePermissions();

  return (
    <div className="menu-container menu-container-approved">
      {hasPermission(
        PLANNED_WAITING_OUTAGES_OPERATIONS_PERMISSIONS.CREATE_PLANNED_OUTAGE
      ) && (
        <AssignToInterruption
          setDrawerValues={setDrawerValues}
          setIsDrawerOpen={setIsDrawerOpen}
          isDrawerOpen={isDrawerOpen}
          selectedRows={selectedRows}
          tooltipHandler={tooltipHandler}
        />
      )}

      {hasPermission(
        PLANNED_WAITING_OUTAGES_OPERATIONS_PERMISSIONS.GET_NON_RECURRING_TREE_NODES_PARALLEL
      ) && (
        <button
          className={getClassNames("menu-item", [
            // [selectedRows?.length != 1, "bottom-disabled"],
            // [selectedRows?.length != 1, "disabled"],
            [true, "bottom-disabled"],
            [true, "disabled"],
          ])}
          // disabled={selectedRows?.length != 1}
          disabled={true}
          onClick={() => {
            optionsHandler("tree");
          }}
        >
          <div className="menu-item__tooltip-bottom">
            {/* <span>{tooltipHandler("one", selectLength)}</span> */}
            <span>Bu operasyon ilerleyen versiyonlarda aktif olacaktır.</span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <NetworkSvg stroke="var(--fg-tertiary-600)" />
              <span>Kesintiyi Ağaçta Göster</span>
            </div>
          </div>
        </button>
      )}
      {hasPermission(
        PLANNED_WAITING_OUTAGES_OPERATIONS_PERMISSIONS.GET_OUTAGE_DETAIL_WITH_PLANNED
      ) && (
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
            <span>{tooltipHandler("one", selectLength)}</span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <DocumentSvg />
              <span>Kesintinin Detayına Git</span>
            </div>
          </div>
        </button>
      )}
      <button
        className={getClassNames("menu-item", [
          // [selectedRows?.length != 1, "disabled"],
          [true, "disabled"],
        ])}
        // disabled={selectedRows?.length != 1}
        disabled={true}
      >
        <div className="menu-item__tooltip">
          {/* <span>{tooltipHandler("one", selectLength)}</span> */}
          <span>Bu operasyon ilerleyen versiyonlarda aktif olacaktır.</span>
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Kesintiyi Haritada Göster</span>
          </div>
        </div>
      </button>
      {hasPermission(
        PLANNED_WAITING_OUTAGES_OPERATIONS_PERMISSIONS.CANCEL_PLANNED_OUTAGE
      ) && (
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
            <span>{tooltipHandler("oneOrTwo", selectLength)}</span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <FolderCloseSvg />
              <span> Kesintiyi İptal Et</span>
            </div>
          </div>
        </button>
      )}

      {hasPermission(
        PLANNED_WAITING_OUTAGES_OPERATIONS_PERMISSIONS.APPROVE_PLANNED_OUTAGE
      ) && (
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
            <span>{tooltipHandler("oneOrTwo", selectLength)}</span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <CheckIconSvg stroke="var(--fg-tertiary-600)" />
              <span> Planlı Kesintiyi Onayla</span>
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

export default AwaitingOutageOperationContent;
