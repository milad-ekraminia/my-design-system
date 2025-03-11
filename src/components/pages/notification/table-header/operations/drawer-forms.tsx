import { useState } from "react";
import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { drawerFormsSelectOptions } from "@/helpers/data/notification";
import { TextArea } from "@/components/ui/input/textarea/textarea";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  drawerValues: {
    title: string;
    type: string;
  };
}
export const DrawerForms = ({ isOpen, onClose, drawerValues }: DrawerProps) => {
  const [activeTab, setActiveTab] = useState("Address");
    const [cbsValue, setCbsValue] = useState("");
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];
  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
    const changeHandler = (e: any) => {
      setCbsValue(e.target.value);
    };
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={drawerValues?.title}>
      <div className="notification-drawer-forms-cotainer">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />

        <div className="notification-drawer-forms-cotainer__content">
          {activeTab == "Address" ? (
            <div className="notification-drawer-forms-cotainer__content-adress">
              <SelectInput
                placeholder="İl seçiniz"
                label="İl"
                setValue={() => {}}
                options={addressSelectOptions.il ?? []}
              />
              <SelectInput
                placeholder="İlçe seçiniz"
                label="İlçe"
                setValue={() => {}}
                options={addressSelectOptions.ilce ?? []}
              />
              <SelectInput
                placeholder="Mahalle seçiniz"
                label="Mahalle"
                setValue={() => {}}
                options={addressSelectOptions.mahale ?? []}
              />
              <SelectInput
                placeholder="Cadde/Sokak seçiniz"
                label="Cadde/Sokak"
                setValue={() => {}}
                options={addressSelectOptions.sokak ?? []}
              />
              <SelectInput
                placeholder="İstasyon seçiniz"
                label="İstasyon"
                setValue={() => {}}
                options={addressSelectOptions.istasyon ?? []}
              />
              <SelectInput
                placeholder="Hücre seçiniz"
                label="Hücre"
                setValue={() => {}}
                options={addressSelectOptions.hucre ?? []}
              />
              <Input label="CBS ID" placeholder="CBS ID giriniz" />
              <SelectInput
                placeholder="Şikayet türü seçiniz"
                label="Şikayet Türü"
                setValue={() => {}}
                options={addressSelectOptions.sikayat ?? []}
              />
              <SelectInput
                placeholder="Önem derecesi seçiniz"
                label="Önem Derecesi"
                setValue={() => {}}
                options={addressSelectOptions.onem ?? []}
              />

              <TextArea label="Açıklama" placeholder="Metin giriniz" />
              <div className="info">
                <div className="info__icon">
                  <TableAlertSvg />
                </div>
                <div className="info__text">
                  <span className="">Şebekenin Son Versiyonuna Göre; </span>
                  <span className="">-‍Etkilenen Abone Sayısı: 490</span>
                  <span className="">-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="notification-drawer-forms-cotainer__content-omp">
              <Input
                label="CBS ID"
                placeholder="CBS ID giriniz"
                onChange={changeHandler}
              />
              {cbsValue ? (
                <>
                  <Input label="İl" disabled={true} value={"Diyarbakır"} />
                  <Input label="İlçe" disabled={true} value={"Kayapınar"} />
                  <Input label="Mahalle" disabled={true} value={"Peyas"} />
                  <Input label="Cadde/Sokak" disabled={true} value={"Gül"} />
                </>
              ) : null}
              <SelectInput
                placeholder="Şikayet türü seçiniz"
                label="Şikayet Türü"
                setValue={() => {}}
                options={ompSelectOptions?.sikayat ?? []}
              />
              <SelectInput
                placeholder="Önem derecesi seçiniz"
                label="Önem Derecesi"
                setValue={() => {}}
                options={ompSelectOptions?.onem ?? []}
              />
              <TextArea label="Açıklama" placeholder="Metin giriniz." />
              <div className="info">
                <div className="info__icon">
                  <TableAlertSvg />
                </div>
                <div className="info__text">
                  <span className="">Şebekenin Son Versiyonuna Göre; </span>
                  <span className="">-‍Etkilenen Abone Sayısı: 490</span>
                  <span className="">-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
};
