import {
  notificationCountColumns,
  notificationCountMockaData,
} from "@/helpers/data/dashboard";
import DashboardTableHeader from "../dashboard-table-header";
import DashboardMap from "../../map-graph/dashboard-map";
import Table from "@/components/ui/Table/table";

const outageLegendItems = [
  { label: "0 Bildirim", color: "#E4E7EC" },
  { label: "0-1k Bildirim", color: "#D1E9FF" },
  { label: "1k-2k Bildirim", color: "#84CAFF" },
  { label: "2k-3k Bildirim", color: "#2E90FA" },
  { label: "+3k Bildirim", color: "#1570EF" },
];

const NotificationsContent = () => {
  return (
    <>
      <DashboardMap
        title="Bildirim Sürelerine Göre Toplam Bildirim Sayısı"
        legendItems={outageLegendItems}
      />
      <Table
        data={notificationCountMockaData}
        columns={notificationCountColumns}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="150px"
        headerChildren={
          <DashboardTableHeader title="Bildirim Kaynak Sistem Sayısı" />
        }
      />
    </>
  );
};

export default NotificationsContent;
