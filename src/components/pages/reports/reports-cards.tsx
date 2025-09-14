import { reportsCards } from "@/helpers/data/reports";
import "./reports.scss";
import { ReportCard } from "./report-card";

export const ReportsCards = ({ setTableData }: { setTableData: (data: any) => void }) => {
  return (
    <div className="reports-cards">
      {reportsCards?.map((item) => (
        <ReportCard key={item.id} item={item} setTableData={setTableData} />
      ))}
    </div>
  );
};
