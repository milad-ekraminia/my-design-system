import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/select-input/select-input";

export const AddNewUser = () => {
  return (
    <div className="add-new-user-wrapper">
      <form className="add-new-user-wrapper__form">
        <div className="row-inputs">
          <Input label="Adı" placeholder="Adı girin" />
          <Input label="Soyadı" placeholder="Soyadı girin" />
        </div>
        <Input label="Kullanıcı Adı" placeholder="Kullanıcı Adını girin" />
        <div className="row-inputs">
          <Input label="E-Posta" placeholder="E-Posta girin" />
          <Input label="Telefon" placeholder="Telefon girin" />
        </div>
        <SelectInput
          placeholder="Statü seçin"
          label="Statü"
          setValue={() => {}}
          options={[]}
        />
        <h4 className="">Birim</h4>
        <div className="row-inputs">
          <SelectInput
            placeholder="Diyarbakır"
            label="İl"
            setValue={() => {}}
            options={[]}
          />
          <SelectInput
            placeholder="İlçe"
            label="Yenişehir"
            setValue={() => {}}
            options={[]}
          />
          <AddPlusSvg />
        </div>
        <div className="row-inputs">
          <Input label="Telefon" placeholder="Telefon girin" />
          <TrashSvg />
        </div>
        <SelectInput
          placeholder="Roller"
          label="Kullanıcı rolünü seçin"
          setValue={() => {}}
          options={[]}
        />
      </form>
    </div>
  );
};
