import SelectInput from "@/components/ui/input/select-input/select-input";
import { energySelectOptions } from "@/helpers/data/outage";

const EnergyDrawer = () => {
  return (
    <div className="energy-drawer">
      <SelectInput
        placeholder="Şebeke unsuru seçiniz"
        label="Şebeke Unsuru"
        setValue={() => {}}
        options={energySelectOptions?.network}
      />
      <SelectInput
        placeholder="Kesinti sebebi seçiniz"
        label="Kesinti Sebebi"
        setValue={() => {}}
        options={energySelectOptions?.reason}
      />
      <SelectInput
        placeholder="Kesinti tipi seçiniz"
        label="Kesinti Tipi"
        setValue={() => {}}
        options={energySelectOptions?.type}
      />
      <SelectInput
        placeholder="Kesinti kaynağı seçiniz"
        label="Kesinti Kaynağı"
        setValue={() => {}}
        options={energySelectOptions?.source}
      />
      <SelectInput
        placeholder="Kesinti nesne türü seçiniz"
        label="Kesintinin Nesne Türü"
        setValue={() => {}}
        options={energySelectOptions?.object}
      />
    </div>
  );
};

export default EnergyDrawer;
