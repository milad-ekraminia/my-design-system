import { DownloadSvg } from "@/assets/icons/download-svg";
import { Button } from "@/components/ui/button/button";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { districts } from "@/helpers/data/dashboard";

interface DashboardTableHeaderProps {
  title: string;
}

const DashboardTableHeader = ({ title }: DashboardTableHeaderProps) => {
  return (
    <div className="dashboard-content-table-header">
      <h3>{title}</h3>
      <div className="options-wrapper">
        <SelectInput options={districts} placeholder="İl seçiniz" />
        <SelectInput options={[]} placeholder="İlçe seçiniz" />
        <Button variant="full" leftIcon={<DownloadSvg />}>
          Dışa Aktar
        </Button>
      </div>
    </div>
  );
};

export default DashboardTableHeader;
