import { Loader } from "@/components/ui/loader/loader";
import Table from "@/components/ui/Table/table";
import {
  interuptionsNotificationColumn,
  
} from "@/helpers/data/notification";
import { dateFormater } from "@/helpers/format-data";
import { JSX } from "react";
interface InteruptionsNotificationProps {
  text: JSX.Element | null;
  data: any[];
  isLoading: boolean;
}
const InteruptionsNotification = ({
  text,
  data,
  isLoading,
}: InteruptionsNotificationProps) => {
  console.log("🚀 ~ datadaws:", data)
  const mappedRows = [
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
