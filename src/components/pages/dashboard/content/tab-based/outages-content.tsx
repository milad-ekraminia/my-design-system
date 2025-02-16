import Table from "@/components/ui/Table/table";
import {
  outagesCountColumns,
  outagesCountMockaData,
} from "@/helpers/data/dashboard";
import DashboardTableHeader from "../dashboard-table-header";
import DashboardMap from "../../map-graph/dashboard-map";

const outageLegendItems = [
  { label: "Sorunsuz", color: "#E4E7EC" },
  { label: "0-1 saat", color: "#D1E9FF" },
  { label: "1-2 saat", color: "#84CAFF" },
  { label: "2-5 saat", color: "#FEC84B" },
  { label: "5-10 saat", color: "#DC6803" },
  { label: "+10 saat", color: "#B42318" },
];

const OutagesContent = () => {
  return (
    <>
      <DashboardMap
        legendItems={outageLegendItems}
        title="Toplam Kesinti Sayısı"
      />
      <Table
        data={outagesCountMockaData}
        columns={outagesCountColumns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="150px"
        headerChildren={
          <DashboardTableHeader title="İllere Göre Kesinti Sayısı" />
        }
      />
    </>
  );
};

export default OutagesContent;
