import SelectInput from "@/components/ui/input/select-input/select-input";

const EnergyDrawer = () => {
  return (
    <div className="energy-drawer">
      <SelectInput
        placeholder="TM "
        label="Şebeke Unsuru"
        setValue={() => {}}
        options={[]}
      />
      <SelectInput
        placeholder="Dışsal..."
        label="Kesinti Sebebi"
        setValue={() => {}}
        options={[]}
      />
      <SelectInput
        placeholder="Bildirimsiz "
        label="Kesinti Tipi"
        setValue={() => {}}
        options={[]}
      />
      <SelectInput
        placeholder="İletim"
        label="Kesinti Kaynağı"
        setValue={() => {}}
        options={[]}
      />
      <SelectInput
        placeholder="Kesici"
        label="Kesintinin Nesne Türü"
        setValue={() => {}}
        options={[]}
      />
    </div>
  );
};

export default EnergyDrawer;
