import { useState } from "react";
import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { TextArea } from "@/components/ui/textarea/textarea";
import { drawerFormsSelectOptions } from "@/helpers/data/outage";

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
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "OMP", active: false, value: "OMP" },
  ];
  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={drawerValues?.title}>
      <div className="drawer-forms-cotainer">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
        <div className="drawer-forms-cotainer__content">
          {activeTab == "Address" ? (
            <div className="drawer-forms-cotainer__content-adres">
              <SelectInput
                placeholder="İl seçin"
                label="İl"
                setValue={() => {}}
                options={addressSelectOptions.il}
              />
              <SelectInput
                placeholder="İlçenizi seçin"
                label="İlçe"
                setValue={() => {}}
                options={addressSelectOptions.ilce}
              />
              <SelectInput
                placeholder="Mahallenizi seçin"
                label="Mahalle"
                setValue={() => {}}
                options={addressSelectOptions.mahale}
              />
              <SelectInput
                placeholder="Sokağınızı seçin"
                label="Sokak"
                setValue={() => {}}
                options={addressSelectOptions.sokak}
              />
              <SelectInput
                placeholder="İstasyonunuzu girin"
                label="İstasyon"
                setValue={() => {}}
                options={addressSelectOptions.istasyon}
              />

              <SelectInput
                placeholder="Hücrenizi seçin"
                label="Hücre"
                setValue={() => {}}
                options={addressSelectOptions.hucre}
              />
              <Input label="CBS ID" placeholder="CBS ID girin" />
              {drawerValues.type == "plansız" ? (
                <>
                  <SelectInput
                    placeholder="Şikayet seçin"
                    label="Şikayet Türü"
                    setValue={() => {}}
                    options={ompSelectOptions?.sikayat}
                  />
                  <SelectInput
                    placeholder="Önem derecesi seçin"
                    label="Önem Derecesi"
                    setValue={() => {}}
                    options={ompSelectOptions?.onem}
                  />
                </>
              ) : (
                <>
                  <div className="drawer-forms-cotainer__content-adres-dates">
                    <Input type="date" label="Başlangıç Tarihi" />
                    <Input type="date" label="Başlangıç Tarihi" />
                  </div>
                  <SelectInput
                    placeholder="Kesinti nedenini seçin"
                    label="Planlı Kesinti Nedeni"
                    setValue={() => {}}
                    options={ompSelectOptions?.kesinti}
                  />
                </>
              )}
              <TextArea label="Açıklama" />
              <div className="info">
                <div className="info__icon">
                  <TableAlertSvg />
                </div>
                <div className="info__text">
                  <span className="">Şebekenin Son Versiyonuna Göre;</span>
                  <span className="">-‍Etkilenen Abone Sayısı: 490</span>
                  <span className="">-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="drawer-forms-cotainer__content-omp">
              <Input label="OMP" />
              {drawerValues.type == "plansız" ? (
                <>
                  <SelectInput
                    placeholder="Şikayet seçin"
                    label="Şikayet Türü"
                    setValue={() => {}}
                    options={ompSelectOptions?.sikayat}
                  />
                  <SelectInput
                    placeholder="Önem derecesi seçin"
                    label="Önem Derecesi"
                    setValue={() => {}}
                    options={ompSelectOptions?.onem}
                  />
                </>
              ) : (
                <>
                  <div className="drawer-forms-cotainer__content-adres-dates">
                    <Input type="date" label="Başlangıç Tarihi" />
                    <Input type="date" label="Başlangıç Tarihi" />
                  </div>
                  <SelectInput
                    placeholder="Kesinti nedenini seçin"
                    label="Planlı Kesinti Nedeni"
                    setValue={() => {}}
                    options={ompSelectOptions?.kesinti}
                  />
                </>
              )}

              <TextArea label="Açıklama" placeholder="Metninizi giriniz." />
              <div className="info">
                <div className="info__icon">
                  <TableAlertSvg />
                </div>
                <div className="info__text">
                  <span className="">Şebekenin Son Versiyonuna Göre;</span>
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
