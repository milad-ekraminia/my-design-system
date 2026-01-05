import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { EmailSvg } from "@/assets/icons/email-svg";
import { FolderArchiveSvg } from "@/assets/icons/folder-archive-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { OutageEnergySvg } from "@/assets/icons/outage-energy-svg";
import { UnArchiveSvg } from "@/assets/icons/un-archive-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { tooltipHandler } from "@/helpers/outage-tooltip-handler";
import { PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS } from "@/helpers/permissions/outages/planned";
import { usePermissions } from "@/hooks/permissions/use-permissions";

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
  const { hasPermission } = usePermissions();

  const chosenData = outageData?.find(
    (item: any) => selectedRows[0] == item.plannedOutageId
  );
  const selectLength = selectedRows?.length;
  const canArchive = () => {
    let status = true;
    selectedRows?.map((row) => {
      const outageItem = outageData?.find(
        (item: any) => row == item.plannedOutageId
      );
      if (outageItem?.statusCode != 4) status = false;
      else status = true;
    });

    return status;
  };
  const canDelete = () => {
    let status = true;
    selectedRows?.map((row) => {
      const outageItem = outageData?.find(
        (item: any) => row == item.plannedOutageId
      );
      if (outageItem?.statusCode != 1 && outageItem?.statusCode != 2)
        status = false;
      else status = true;
    });

    return status;
  };
  const showArchive = () => {
    return (
      selectedRows?.every((row) => {
        const outageItem = outageData?.find(
          (item: any) => row === item.plannedOutageId
        );
        if (!outageItem?.outageId || outageItem.activityStatus == null) {
          return false;
        }

        return outageItem.activityStatus == 0;
      }) ?? false
    );
  };
  const showUnArchive = () => {
    return (
      selectedRows?.every((row) => {
        const outageItem = outageData?.find(
          (item: any) => row === item.plannedOutageId
        );
        if (!outageItem?.outageId || outageItem.activityStatus == null) {
          return false;
        }

        return outageItem.activityStatus == 5;
      }) ?? false
    );
  };

  return (
    <div className="menu-container menu-container-approved ">
      {hasPermission(
        PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS.GET_NON_RECURRING_TREE_NODES_PARALLEL
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectedRows?.length != 1, "bottom-disabled"],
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
        PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS.ENERGIZE_THE_INTERRUPTION
      ) && (
        <button
          className={getClassNames("menu-item", [
            [
              selectedRows?.length != 1 || chosenData?.statusCode != 3,
              "bottom-disabled",
            ],
            [
              selectedRows?.length != 1 || chosenData?.statusCode != 3,
              "disabled",
            ],
          ])}
          disabled={selectedRows?.length != 1 || chosenData?.statusCode !== 3}
          onClick={() => {
            optionsHandler("energy");
          }}
        >
          <div className="menu-item__tooltip-bottom">
            <span>
              {tooltipHandler("one", selectLength) ??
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
      )}
      {hasPermission(
        PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS.GET_OUTAGE_DETAIL_WITH_PLANNED
      ) && (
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
        PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS.CANCEL_PLANNED_OUTAGE
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectedRows?.length < 1 || !canDelete(), "disabled"],
          ])}
          disabled={selectedRows?.length < 1 || !canDelete()}
          onClick={() => {
            optionsHandler("cancel-notif", selectedRows);
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("oneOrTwo", selectLength) ??
                "İlgili aksiyon sadece onay sürecinde gerçekleştirilebilir."}
            </span>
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
        PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS.MANUAL_SMS_SEND
      ) && (
        <button
          className={getClassNames("menu-item", [
            // [selectedRows?.length != 1, "disabled"],
            [true, "disabled"],
          ])}
          // disabled={selectedRows?.length != 1}
          disabled={true}
          onClick={() => {
            optionsHandler("sms");
          }}
        >
          <div className="menu-item__tooltip">
            <span>Bu operasyon ilerleyen versiyonlarda aktif olacaktır.</span>
            {/* <span>{tooltipHandler("one", selectLength)}</span> */}
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <EmailSvg />
              <span> Manuel SMS Gönder</span>
            </div>
          </div>
        </button>
      )}
      {hasPermission(
        PLANNED_APPROVED_OUTAGES_OPERATIONS_PERMISSIONS.ARCHIVE_PLANNED_OUTAGE
      ) &&
        showArchive() && (
          <button
            className={getClassNames("menu-item", [
              [selectedRows?.length < 1 || !canArchive(), "disabled"],
            ])}
            disabled={selectedRows?.length < 1 || !canArchive()}
            onClick={() => {
              optionsHandler("archive-notif");
            }}
          >
            <div className="menu-item__tooltip">
              <span>
                {tooltipHandler("oneOrTwo", selectLength) ??
                  "İlgili aksiyon sadece tamamlanan kesintilerde yapılabilir."}
              </span>
            </div>
            <div className="menu-item-text">
              <div className="menu-item-text-title">
                <FolderArchiveSvg />
                <span> Kesintiyi Arşivle</span>
              </div>
            </div>
          </button>
        )}
      {showUnArchive() && (
        <button
          className={getClassNames("menu-item", [
            [selectLength < 1 || !canArchive(), "disabled"],
          ])}
          disabled={selectLength < 1 || !canArchive()}
          onClick={() => {
            optionsHandler("un-archive-notif");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("oneOrTwo", selectLength) ??
                "İlgili aksiyon yalnızca kapalı kesintiler için yapılabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <UnArchiveSvg />
              <span> Kesintiyi Arşivden Kaldır</span>
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

export default ApprovedOutageOperationContent;
