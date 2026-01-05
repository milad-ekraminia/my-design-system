import { DocumentSvg } from "@/assets/icons/document-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { FolderArchiveSvg } from "@/assets/icons/folder-archive-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close-svg";
import { NetworkSvg } from "@/assets/icons/network-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { OutageEnergySvg } from "@/assets/icons/outage-energy-svg";
import { tooltipHandler } from "@/helpers/outage-tooltip-handler";
import { OutageItemType } from "@/types/components/pages/outage";
import { MergeOutageSvg } from "@/assets/icons/merge-outage-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { FolderCheckMarkSvg } from "@/assets/icons/folder-check-mark-svg";
import { OUTAGES_OPERATIONS_PERMISSIONS } from "@/helpers/permissions/outages/unplanned";
import { usePermissions } from "@/hooks/permissions/use-permissions";
import { EmailSvg } from "@/assets/icons/email-svg";
import { UnArchiveSvg } from "@/assets/icons/un-archive-svg";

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
  outageData: OutageItemType[] | undefined;
}
const OutageOperationContent = ({
  selectedRows,
  optionsHandler,
  setDrawerValues,
  setIsDrawerOpen,
  isDrawerOpen,
  outageData,
}: OperationsProps) => {
  const { hasPermission } = usePermissions();

  const chosenData = outageData?.find(
    (item: OutageItemType) => selectedRows[0] == item.outageId
  );
  const createOutageHandler = () => {
    setIsDrawerOpen(!isDrawerOpen);
    setDrawerValues({
      title: "Plansız Kesinti Oluştur",
      formType: "plansız",
      type: "form",
    });
  };
  const selectLength = selectedRows?.length;
  const canArchive = () => {
    let status = true;
    selectedRows?.map((row) => {
      const outageItem = outageData?.find(
        (item: OutageItemType) => row == item.outageId
      );
      if (outageItem?.status != 3) status = false;
      else status = true;
    });

    return status;
  };
  const showArchive = () => {
    let status = true;
    selectedRows?.map((row) => {
      const outageItem = outageData?.find(
        (item: OutageItemType) => row == item.outageId
      );
      if (outageItem?.activityStatus != 0) status = false;
    });
    if (selectedRows?.length < 1) status = false;
    return status;
  };
  const showUnArchive = () => {
    let status = true;
    selectedRows?.map((row) => {
      const outageItem = outageData?.find(
        (item: OutageItemType) => row == item.outageId
      );
      if (outageItem?.activityStatus != 5) status = false;
    });
    if (selectedRows?.length < 1) status = false;

    return status;
  };
  const canMerge = () => {
    let status = true;
    selectedRows?.map((row) => {
      const outageItem = outageData?.find(
        (item: OutageItemType) => row == item?.outageId
      );
      if (outageItem?.status != 1) status = false;
      else status = true;
    });

    return status;
  };

  return (
    <div className="menu-container">
      {hasPermission(
        OUTAGES_OPERATIONS_PERMISSIONS.CREATE_MANUAL_NOTIFICATION
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectLength != 0, "disabled"],
            [selectLength != 0, "bottom-disabled"],
          ])}
          disabled={selectLength != 0}
          onClick={() => {
            createOutageHandler();
          }}
        >
          <div className="menu-item__tooltip-bottom">
            <span>{tooltipHandler("zero", selectLength)}</span>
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
        OUTAGES_OPERATIONS_PERMISSIONS.GET_NON_RECURRING_TREE_NODES_PARALLEL
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectLength != 1, "disabled"],
            [selectLength != 1, "bottom-disabled"],
          ])}
          disabled={selectLength != 1}
          onClick={() => {
            optionsHandler("tree");
          }}
        >
          <div className="menu-item__tooltip-bottom">
            <span>{tooltipHandler("one", selectLength)}</span>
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
        OUTAGES_OPERATIONS_PERMISSIONS.CREAT_UNPLANNED_OUTAGE_STEP
      ) && (
        <button
          className={getClassNames("menu-item", [
            [selectedRows?.length != 1 || chosenData?.status != 1, "disabled"],
          ])}
          disabled={selectedRows?.length != 1 || chosenData?.status != 1}
          onClick={() => {
            optionsHandler("create-rank");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("one", selectedRows?.length) ??
                "İlgili aksiyon sadece açık kesintiler için yapılabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <FolderCheckMarkSvg />
              <span>Kademe Oluştur</span>
            </div>
          </div>
        </button>
      )}
      {hasPermission(
        OUTAGES_OPERATIONS_PERMISSIONS.ENERGIZE_THE_INTERRUPTION
      ) && (
        <button
          className={getClassNames("menu-item", [
            [
              selectLength != 1 ||
                !chosenData?.outageId ||
                chosenData?.status != 1,
              "disabled",
            ],
          ])}
          disabled={
            selectLength != 1 ||
            !chosenData?.outageId ||
            chosenData?.status != 1
          }
          onClick={() => {
            optionsHandler("energy");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("one", selectLength) ??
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
      )}
      {hasPermission(
        OUTAGES_OPERATIONS_PERMISSIONS.GET_OUTAGE_DETAIL_WITH_OUTAGE_ID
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
            <span> {tooltipHandler("one", selectLength)} </span>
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
          // [selectLength != 1, "disabled"],
          [true, "disabled"],
        ])}
        // disabled={selectLength != 1}
        disabled={true}
      >
        <div className="menu-item__tooltip">
          <span> Bu operasyon ilerleyen versiyonlarda aktif olacaktır. </span>
          {/* <span> {tooltipHandler("one", selectLength)} </span>{" "} */}
        </div>
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Kesintiyi Haritada Göster</span>
          </div>
        </div>
      </button>
      {hasPermission(OUTAGES_OPERATIONS_PERMISSIONS.CANCEL_OUTAGE) && (
        <button
          className={getClassNames("menu-item", [
            [selectLength < 1 || chosenData?.status == 8, "disabled"],
          ])}
          disabled={selectLength < 1 || chosenData?.status == 8}
          onClick={() => {
            optionsHandler("cancel-notif", selectedRows);
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("oneOrTwo", selectLength) ??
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
      )}
      {hasPermission(OUTAGES_OPERATIONS_PERMISSIONS.ARCHIVE_OUTAGE) &&
        showArchive() && (
          <button
            className={getClassNames("menu-item", [
              [selectLength < 1 || !canArchive(), "disabled"],
            ])}
            disabled={selectLength < 1 || !canArchive()}
            onClick={() => {
              optionsHandler("archive-notif");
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
      {hasPermission(OUTAGES_OPERATIONS_PERMISSIONS.MERGE_OUTAGE) && (
        <button
          className={getClassNames("menu-item", [
            [selectLength < 2 || !canMerge(), "disabled"],
          ])}
          disabled={selectLength < 2 || !canMerge()}
          onClick={() => {
            optionsHandler("merge-outages");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("moreThanTwo", selectLength) ??
                "İlgili aksiyon yalnızca açık kesintiler için yapılabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <MergeOutageSvg />
              <span> Kesintileri Birleştir</span>
            </div>
          </div>
        </button>
      )}
      {hasPermission(OUTAGES_OPERATIONS_PERMISSIONS.SEND_MANUAL_SMS) && (
        <button
          className={getClassNames("menu-item", [
            [selectedRows?.length != 1 || chosenData?.status != 1, "disabled"],
          ])}
          disabled={selectedRows?.length != 1 || chosenData?.status != 1}
          onClick={() => {
            optionsHandler("unplanned-sms");
          }}
        >
          <div className="menu-item__tooltip">
            <span>
              {tooltipHandler("one", selectLength) ??
                "İlgili aksiyon sadece açık kesintiler için yapılabilir."}
            </span>
          </div>
          <div className="menu-item-text">
            <div className="menu-item-text-title">
              <EmailSvg />
              <span> Manuel SMS Gönder</span>
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

export default OutageOperationContent;
