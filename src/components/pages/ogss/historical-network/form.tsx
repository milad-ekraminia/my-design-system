import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import "./index.scss";
import DateInput from "@/components/ui/input/date-input/date-input";

export const HistoricalNetworkForm = () => {
  return (
    <div className="historical-network__form">
      <Input placeholder="OMP Numarası" />
      <Input placeholder="OMP Adı" />
      <DateInput onChange={() => {}} />
      <Input placeholder="Versiyon" />
      <Input placeholder="GIS Numarası" />
      <Button>Ara</Button>
    </div>
  );
};
