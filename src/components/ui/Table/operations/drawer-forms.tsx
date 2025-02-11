import React from "react";
import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}
export const DrawerForms = ({ isOpen, onClose, title }: DrawerProps) => {
  const [activeTab, setActiveTab] = React.useState(0);
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "OMP", active: false, value: "OMP" },
  ];
  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={title}>
      <div className="drawer-forms-cotainer">
        <Tabs
          tabs={tabs}
          activeTab={"Test 2"}
          onTabClick={(tabIndex) => setActiveTab(Number(tabIndex))}
        />
        <div className="drawer-forms-cotainer__content">
          {activeTab == 0 ? (
            <div className="drawer-forms-cotainer__content-adres">
              <SelectInput
                placeholder="İlinizi seçin"
                label="İl"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="İlçenizi seçin"
                label="İlçe"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="Mahallenizi seçin"
                label="Mahalle"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="Sokağınızı seçin"
                label="Sokak"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="İstasyonunuzu girin"
                label="İstasyon"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="İstasyonunuzu girin"
                label="İstasyon"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="Hücrenizi seçin"
                label="Hücre"
                setValue={() => {}}
                options={[]}
              />
              <Input label="CBS ID" placeholder="CBS ID girin" />
              <div className="drawer-forms-cotainer__content-adres-dates">
                <Input type="date" label="Başlangıç Tarihi" />
                <Input type="date" label="Başlangıç Tarihi" />
              </div>
              <SelectInput
                placeholder="Kesinti nedenini seçin"
                label="Planlı Kesinti Nedeni"
                setValue={() => {}}
                options={[]}
              />
              <Input label="Açıklama" textarea={true} />
            </div>
          ) : (
            <div className="drawer-forms-cotainer__content-omp">
              <Input label="OMP" />
              <SelectInput
                placeholder="Şikayet seçin"
                label="Şikayet Türü"
                setValue={() => {}}
                options={[]}
              />
              <SelectInput
                placeholder="Önem derecesi seçin"
                label="Önem Derecesi"
                setValue={() => {}}
                options={[]}
              />
              <Input
                label="Açıklama"
                textarea={true}
                placeholder="Metninizi giriniz."
              />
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
