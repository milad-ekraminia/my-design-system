import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { drawerFormsSelectOptions } from "@/helpers/data/outage";
const addressSelectOptions = drawerFormsSelectOptions[0];

export const EditDataDetailAdress = () => {
  return (
    <div className="edit-detail-form">
      <SelectInput
        placeholder="İlinizi seçin"
        label="İl"
        setValue={() => {}}
        options={addressSelectOptions.il ?? []}
      />
      <SelectInput
        placeholder="İlçenizi seçin"
        label="İlçe"
        setValue={() => {}}
        options={addressSelectOptions.ilce ?? []}
      />

      <SelectInput
        placeholder="Mahallenizi seçin"
        label="Mahalle"
        setValue={() => {}}
        options={addressSelectOptions.mahale ?? []}
      />

      <SelectInput
        placeholder="İstasyonunuzu girin"
        label="İstasyon"
        setValue={() => {}}
        options={addressSelectOptions.istasyon ?? []}
      />

      <SelectInput
        placeholder="Kesintı Noktaları seçin"
        label="Kesintı Noktaları"
        setValue={() => {}}
        options={addressSelectOptions.hucre ?? []}
      />
      <Input readOnly label="CBS ID" placeholder="CBS ID girin" />
    </div>
  );
};
