import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { CircledWarningSvg } from "@/assets/icons/circled-warning-svg";
import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import { Button } from "@/components/ui/button/button";
import DateInput from "@/components/ui/input/date-input/date-input";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Tabs from "@/components/ui/tabs/tabs";
import { drawerFormsSelectOptions } from "@/helpers/data/outage";
import { useState } from "react";

interface DrawerProps {
  drawerValues: {
    title: string;
    type: string;
    formType?: string;
  };
}
export const DrawerForms = ({ drawerValues }: DrawerProps) => {
  const [activeTab, setActiveTab] = useState("Address");
  const [cbsValue, setCbsValue] = useState("");
  const [activeStage, setActiveStage] = useState(0);
  const [stageFormData, setStageFormData] = useState<
    Record<
      number,
      {
        city: string;
        district: string;
        neighborhood: string;
        stationId: string;
        ompId: string;
        cbsId: string;
        reason: string;
        startDate: string;
        endDate: string;
        description: string;
      }
    >
  >({});

  const [stages, setStages] = useState([{ id: 0, title: "1. Kademe" }]);
  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];
  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
  const changeHandler = (e: any) => {
    setCbsValue(e.target.value);
  };
  const stageHandler = () => {
    setStages((prev) => {
      const nextId = prev.length;
      return [...prev, { id: nextId, title: `${nextId + 1}. Kademe` }];
    });
  };
  const handleStageInputChange = (
    stageId: number,
    field: string,
    value: string
  ) => {
    setStageFormData((prev) => ({
      ...prev,
      [stageId]: {
        ...prev[stageId],
        [field]: value,
      },
    }));
  };
  return (
    <div className="outage-drawer-forms-cotainer">
      <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />
      <div className="outage-drawer-forms-cotainer__content">
        {drawerValues?.formType == "planlı" ? (
          <div className="stage-box">
            <div className="stage-box__header">
              <span className="">
                {stages?.length > 1 ? "Planlı Kademeli Kesinti Oluştur" : null}
              </span>
              <Button
                variant="secondary"
                leftIcon={<AddPlusSvg stroke="#344054" />}
                onClick={stageHandler}
              >
                Kademe Ekle
              </Button>
            </div>
            {stages?.length > 1 ? (
              <div className="stage-box__body">
                {stages?.map((item) => (
                  <Button
                    key={item?.id}
                    onClick={() => setActiveStage(item.id)}
                    variant={item.id === activeStage ? "primary" : "secondary"}
                  >
                    {item?.title}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
        {drawerValues?.formType == "planlı" ? (
          <div className="warning-box">
            <div className="warning-box__icon">
              <CircledWarningSvg />
            </div>
            <p className="warning-box__text">
              Planlı Kesinti planlanan başlangıç zamanından en az 48 saat önce
              oluşturulmalıdır.
            </p>
          </div>
        ) : null}
        {activeTab == "Address" ? (
          <div className="outage-drawer-forms-cotainer__content-adress">
            <SelectInput
              placeholder="İl seçiniz"
              label="İl"
              setValue={(val: any) =>
                handleStageInputChange(activeStage, "city", val)
              }
              selected={stageFormData[activeStage]?.city ?? ""}
              options={addressSelectOptions.il ?? []}
            />
            <SelectInput
              placeholder="İlçe seçiniz"
              label="İlçe"
              setValue={(val: any) =>
                handleStageInputChange(activeStage, "district", val)
              }
              selected={stageFormData[activeStage]?.district ?? ""}
              options={addressSelectOptions.ilce ?? []}
            />
            <SelectInput
              placeholder="Mahalle seçiniz"
              label="Mahalle"
              setValue={(val: any) =>
                handleStageInputChange(activeStage, "neighborhood", val)
              }
              selected={stageFormData[activeStage]?.neighborhood ?? ""}
              options={addressSelectOptions.mahale ?? []}
            />
            <SelectInput
              placeholder="İstasyon seçiniz"
              label="İstasyon"
              setValue={(val: any) =>
                handleStageInputChange(activeStage, "stationId", val)
              }
              selected={stageFormData[activeStage]?.stationId ?? ""}
              options={addressSelectOptions.istasyon ?? []}
            />
            <SelectInput
              placeholder="Hücre seçiniz"
              label="Kesinti Noktaları"
              setValue={(val: any) =>
                handleStageInputChange(activeStage, "ompId", val)
              }
              selected={stageFormData[activeStage]?.ompId ?? ""}
              options={addressSelectOptions.hucre ?? []}
            />
            <Input
              readOnly
              label="CBS ID"
              value={stageFormData[activeStage]?.cbsId ?? ""}
              placeholder="CBS ID giriniz"
            />
            {drawerValues.formType == "plansız" ? (
              <>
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
              </>
            ) : (
              <>
                <div className="outage-drawer-forms-cotainer__content-adress-dates">
                  <DateInput
                    dateFormat="YYYY/MM/DD HH:mm"
                    hasTime={true}
                    label="Planlanan Başlangıç Zamanı"
                    value={stageFormData[activeStage]?.startDate ?? ""}
                    onChange={(dateStr: string) =>
                      handleStageInputChange(activeStage, "startDate", dateStr)
                    }
                  />
                  <DateInput
                    dateFormat="YYYY/MM/DD HH:mm"
                    hasTime={true}
                    label="Planlanan Bitiş Zamanı"
                    value={stageFormData[activeStage]?.endDate ?? ""}
                    onChange={(dateStr: string) =>
                      handleStageInputChange(activeStage, "endDate", dateStr)
                    }
                  />
                </div>
                <SelectInput
                  placeholder="Kesinti nedenini seçiniz"
                  label="Planlı Kesinti Nedeni"
                  setValue={(val: any) =>
                    handleStageInputChange(activeStage, "reason", val)
                  }
                  selected={stageFormData[activeStage]?.reason ?? ""}
                  options={ompSelectOptions?.kesinti ?? []}
                />
              </>
            )}
            <TextArea
              label="Açıklama"
              placeholder="Metin giriniz."
              value={stageFormData[activeStage]?.description ?? ""}
              onChange={(e) =>
                handleStageInputChange(
                  activeStage,
                  "description",
                  e.target.value
                )
              }
            />{" "}
            <div className="info">
              <div className="info__icon">
                <TableAlertSvg />
              </div>
              <div className="info__text">
                <span>Şebekenin Son Versiyonuna Göre;</span>
                <span>-‍Etkilenen Abone Sayısı: 490</span>
                <span>-Etkilenen Kofre Sayısı:120</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="outage-drawer-forms-cotainer__content-omp">
            <Input
              readOnly
              label="CBS ID"
              placeholder="CBS ID giriniz"
              onChange={changeHandler}
            />
            {cbsValue ? (
              <>
                <Input label="İl" disabled={true} value={"Diyarbakır"} />
                <Input label="İlçe" disabled={true} value={"Kayapınar"} />
                <Input label="Mahalle" disabled={true} value={"Peyas"} />
              </>
            ) : null}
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
                    dateFormat="YYYY/MM/DD HH:mm"
                    hasTime={true}
                    onChange={() => {}}
                    label="Planlanan Başlangıç Zamanı"
                  />
                  <DateInput
                    dateFormat="YYYY/MM/DD HH:mm"
                    hasTime={true}
                    onChange={() => {}}
                    label="Planlanan Bitiş Zamanı"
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

            <TextArea label="Açıklama" placeholder="Metin giriniz." />
            <div className="info">
              <div className="info__icon">
                <TableAlertSvg />
              </div>
              <div className="info__text">
                <span>Şebekenin Son Versiyonuna Göre;</span>
                <span>-‍Etkilenen Abone Sayısı: 490</span>
                <span>-Etkilenen Kofre Sayısı:120</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
