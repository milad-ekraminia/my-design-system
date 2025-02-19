import SelectInput from "@/components/ui/input/select-input/select-input";
import { energySelectOptions } from "@/helpers/data/outage";

const EnergyDrawer = () => {
  return (
    <div className="energy-drawer">
      <SelectInput
        placeholder="TM "
        label="Şebeke Unsuru"
        setValue={() => {}}
        options={energySelectOptions?.network}
      />
      <SelectInput
        placeholder="Dışsal..."
        label="Kesinti Sebebi"
        setValue={() => {}}
        options={energySelectOptions?.reason}
      />
      <SelectInput
        placeholder="Bildirimsiz "
        label="Kesinti Tipi"
        setValue={() => {}}
        options={energySelectOptions?.type}
      />
      <SelectInput
        placeholder="İletim"
        label="Kesinti Kaynağı"
        setValue={() => {}}
        options={energySelectOptions?.source}
      />
      <SelectInput
        placeholder="Kesici"
        label="Kesintinin Nesne Türü"
        setValue={() => {}}
        options={energySelectOptions?.object}
      />
    </div>
  );
};

export default EnergyDrawer;
