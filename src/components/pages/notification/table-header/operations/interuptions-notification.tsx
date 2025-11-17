import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { OutageStatusTypes, SourceSystems } from "@/definitions/enum";
import { interuptionsNotificationColumn } from "@/helpers/data/notification";
import { dateFormater } from "@/helpers/format-data";
import { useTableColumns } from "@/hooks/use-table-columns";
import { JSX } from "react";
import { useTranslation } from "react-i18next";
interface InteruptionsNotificationProps {
  text: JSX.Element | null;
  data: any;
  isLoading: boolean;
  drawerValues?: any;
}
const InteruptionsNotification = ({
  text,
  data,
  isLoading,
  drawerValues,
}: InteruptionsNotificationProps) => {
  const { t } = useTranslation();
  const baseRows = [
    {
      bilgiler: "Kesinti Başlangıc Tarihi",
      mevcut: dateFormater(data?.currentStartOutageDate),
      yeni: dateFormater(data?.newStartOutageDate),
    },
    {
      bilgiler: "Kesintinin kaynağı",
      mevcut: data?.currentSourceSystemId
        ? t(`Enum.${SourceSystems[data?.currentSourceSystemId]}`)
        : "-",
      yeni: data?.newSourceSystemId
        ? t(`Enum.${SourceSystems[data?.newSourceSystemId]}`)
        : "-",
    },
  ];

  const extraRow = {
    bilgiler: "Kesinti Durumu",
    mevcut: data?.currentOutageStatus
      ? t(`Enum.${OutageStatusTypes[data?.currentOutageStatus]}`)
      : "-",
    yeni: data?.newOutageStatus
      ? t(`Enum.${OutageStatusTypes[data?.newOutageStatus]}`)
      : "-",
  };

  const mappedRows =
    drawerValues?.type == "ayir" ? [extraRow, ...baseRows] : baseRows;
  const { columnOrder, setColumnOrder, effectiveColumns } = useTableColumns({
    tableName: "InteruptionsNotificationTable",
    allColumns: interuptionsNotificationColumn,
  });
  console.log(
    "🚀 ~ InteruptionsNotification ~ data?.inconsistentList?.length:",
    !data?.inconsistentList || data?.inconsistentList?.length < 1
  );
  return (
    <div className="interuptions-notification">
      <span className="interuptions-notification__title">{text}</span>
      {data?.inconsistentList || data?.inconsistentList.length < 1 && (
        <div className="interuptions-notification__body">
          <Table
            data={mappedRows ?? []}
            columns={effectiveColumns}
            hasPagination={false}
            isLoading={isLoading}
            renderLoading={() => <Loader />}
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
          />
        </div>
      )}
    </div>
  );
};

export default InteruptionsNotification;
