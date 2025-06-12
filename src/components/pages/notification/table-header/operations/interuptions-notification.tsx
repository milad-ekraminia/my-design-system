import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import { interuptionsNotificationColumn } from "@/helpers/data/notification";
import { dateFormater } from "@/helpers/format-data";
import { JSX } from "react";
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
  const baseRows = [
    {
      bilgiler: "Kesinti Başlangıc Tarihi",
      mevcut: dateFormater(data?.currentStartOutageDate),
      yeni: dateFormater(data?.newStartOutageDate),
    },
    {
      bilgiler: "Kesintinin kaynağı",
      mevcut: data?.currentSourceSystemId,
      yeni: data?.newSourceSystemId,
    },
  ];

  const extraRow = {
    bilgiler: "Kesinti Durumu",
    mevcut: data?.currentOutageStatus,
    yeni: data?.newOutageStatus,
  };

  const mappedRows =
    drawerValues?.type == "ayir" ? [extraRow, ...baseRows] : baseRows;
  return (
    <div className="interuptions-notification">
      <span className="interuptions-notification__title">{text}</span>
      <Table
        data={mappedRows ?? []}
        columns={interuptionsNotificationColumn}
        hasPagination={false}
        isLoading={isLoading}
        renderLoading={() => <Loader />}
      />
    </div>
  );
};

export default InteruptionsNotification;
