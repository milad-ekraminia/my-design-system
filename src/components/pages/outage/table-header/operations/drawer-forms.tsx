import { useState } from "react";
import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Tabs from "@/components/ui/tabs/tabs";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { Input } from "@/components/ui/input/Input";
import { drawerFormsSelectOptions } from "@/helpers/data/outage";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import DateInput from "@/components/ui/input/date-input/date-input";
import { getTodayDate } from "@/helpers/get-today-date";

interface DrawerProps {
  drawerValues: {
    title: string;
    type: string;
    formType?: string;
  };
}
export const DrawerForms = ({ drawerValues }: DrawerProps) => {
  const [activeTab, setActiveTab] = useState("Address");
  const todayDate = getTodayDate();

  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];
  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
  return (
    <div className="outage-drawer-forms-cotainer">
      <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
      <div className="outage-drawer-forms-cotainer__content">
        {activeTab == "Address" ? (
          <div className="outage-drawer-forms-cotainer__content-adress">
            <SelectInput
              placeholder="İl seçiniz"
              label="İl"
              setValue={() => {}}
              options={addressSelectOptions.il ?? []}
            />
            <SelectInput
              placeholder="İlçenizi seçiniz"
              label="İlçe"
              setValue={() => {}}
              options={addressSelectOptions.ilce ?? []}
            />
            <SelectInput
              placeholder="Mahallenizi seçiniz"
              label="Mahalle"
              setValue={() => {}}
              options={addressSelectOptions.mahale ?? []}
            />
            <SelectInput
              placeholder="Sokağınızı seçiniz"
              label="Sokak"
              setValue={() => {}}
              options={addressSelectOptions.sokak ?? []}
            />
            <SelectInput
              placeholder="İstasyonunuzu giriniz"
              label="İstasyon"
              setValue={() => {}}
              options={addressSelectOptions.istasyon ?? []}
            />

            <SelectInput
              placeholder="Hücrenizi seçiniz"
              label="Hücre"
              setValue={() => {}}
              options={addressSelectOptions.hucre ?? []}
            />
            <Input label="CBS ID" placeholder="CBS ID giriniz" />
            {drawerValues.formType == "plansız" ? (
              <>
                <SelectInput
                  placeholder="Şikayet seçiniz"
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
              </>
            ) : (
              <>
                <div className="outage-drawer-forms-cotainer__content-adress-dates">
                  <DateInput
                    // value={todayDate}
                    dateFormat="YYYY/MM/DD HH:mm"
                    hasTime={true}
                    onChange={() => {}}
                    label="Planlanan Bitiş Zamanı PIX"
                  />
                  <DateInput
                    dateFormat="YYYY/MM/DD HH:mm"
                    hasTime={true}
                    onChange={() => {}}
                    label="Planlanan Başlangıç Zamanı"
                  />
                </div>
                <SelectInput
                  placeholder="Kesinti nedenini seçiniz"
                  label="Planlı Kesinti Nedeni"
                  setValue={() => {}}
                  options={ompSelectOptions?.kesinti ?? []}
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
        ) : (
          <div className="outage-drawer-forms-cotainer__content-omp">
            <Input label="CBS ID" placeholder="CBS ID giriniz" />
            {drawerValues.formType == "plansız" ? (
              <>
                <SelectInput
                  placeholder="Şikayet seçiniz"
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
              </>
            ) : (
              <>
                <div className="outage-drawer-forms-cotainer__content-adress-dates">
                  <DateInput
                    value={todayDate}
                    onChange={() => {}}
                    label="Planlanan Bitiş Zamanı"
                  />
                  <DateInput
                    value={todayDate}
                    onChange={() => {}}
                    label="Planlanan Başlangıç Zamanı"
                  />
                </div>
                <SelectInput
                  placeholder="Kesinti nedenini seçiniz"
                  label="Planlı Kesinti Nedeni"
                  setValue={() => {}}
                  options={ompSelectOptions?.kesinti ?? []}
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
  );
};
