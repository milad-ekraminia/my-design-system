import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import "./index.scss";
export const SimulationForm = () => {
  return (
    <div className="simulation__form">
      <Input placeholder="OMP Numarası" />
      <Input placeholder="OMP Adı" />
      <Input placeholder="GIS Numarası" />
      <Button>Ara</Button>
    </div>
  );
};
