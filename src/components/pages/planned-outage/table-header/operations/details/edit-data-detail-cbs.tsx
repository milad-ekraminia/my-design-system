import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { drawerFormsSelectOptions } from "@/helpers/data/outage";
const addressSelectOptions = drawerFormsSelectOptions[0];

export const EditDataDetailCbs = () => {
  return (
    <div className="edit-detail-form">
      <Input readOnly label="CBS ID" placeholder="CBS ID girin" />
      <SelectInput
        placeholder="İlinizi seçin"
        label="İl"
        setValue={() => {}}
        options={addressSelectOptions.il ?? []}
        disabled
      />
      <SelectInput
        placeholder="İlçenizi seçin"
        label="İlçe"
        setValue={() => {}}
        options={addressSelectOptions.ilce ?? []}
        disabled
      />

      <SelectInput
        placeholder="Mahallenizi seçin"
        label="Mahalle"
        setValue={() => {}}
        options={addressSelectOptions.mahale ?? []}
        disabled
      />

      <SelectInput
        placeholder="İstasyonunuzu girin"
        label="İstasyon"
        setValue={() => {}}
        options={addressSelectOptions.istasyon ?? []}
        disabled
      />

      <SelectInput
        placeholder="Kesintı Noktaları seçin"
        label="Kesintı Noktaları"
        setValue={() => {}}
        options={addressSelectOptions.hucre ?? []}
        disabled
      />
    </div>
  );
}
