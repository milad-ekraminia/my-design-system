import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Tabs from "@/components/ui/tabs/tabs";
import { drawerFormsSelectOptions } from "@/helpers/data/notification";
import {
  useCreateUnplannedOutage,
  useStationWithAddress,
} from "@/hooks/notifications";
import { useToast } from "@/providers/toast-provider";
import { useEffect, useState } from "react";
import locationData from "@/helpers/data/converted_output.json";
import { useQueryClient } from "@tanstack/react-query";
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
  const [cities, setCities] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);
  const [form, setForm] = useState({
    city: "",
    district: "",
    neighborhood: "",
    cell: "",
    complaint: "",
    importance: "",
    description: "",
    cbsId: "",
    stationId: "",
  });
  const { showToast } = useToast();
  const { data: stationData } = useStationWithAddress({
    city: form.city,
    district: form.district,
    neighborhood: form.neighborhood,
    stationId: form.stationId,
  });

  const tabs = [
    { id: 0, title: "Adres", active: true, value: "Address" },
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];

  const createUnplannedOutage = useCreateUnplannedOutage();
  const queryClient = useQueryClient();

  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];
  useEffect(() => {
    const emptyForm = {
      city: "",
      district: "",
      neighborhood: "",
      cell: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    };
    setForm(emptyForm);
  }, [activeTab]);
  useEffect(() => {
    const emptyForm = {
      district: "",
      neighborhood: "",
      cell: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    };
    setForm((prev) => ({ ...prev, ...emptyForm }));
  }, [form?.city]);
  useEffect(() => {
    setCities([...locationData.il]);
  }, []);

  useEffect(() => {
    const chosenCity = cities?.find((item) => item?.id == form?.city);
    const districts = locationData?.ilce.filter((item) => {
      return item?.parentId == chosenCity?.id;
    });
    setDistricts([...districts]);
  }, [form?.city]);

  useEffect(() => {
    const chosenDistrict = districts?.find(
      (item) => item?.id == form?.district
    );
    const neighborhoods = locationData?.mahalle.filter(
      (item) => item?.parentId == chosenDistrict?.id
    );
    setNeighborhoods([...neighborhoods]);
  }, [form?.district]);

  const updateForm = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key == "neighborhood") {
      const station = neighborhoods.find((item) => item?.id == value);
      setForm((prev) => ({ ...prev, stationId: station?.station_idd }));
    }
  };
  const keysToInvalidate = [
    ["NotificationGrid"],
    ["ActiveNotificationCount"],
    ["CancelNotificationCount"],
    ["OutagesAssignedNotificationCount"],
  ];
  const onSubmit = () => {
    const dataParams = {
      cbsId: form?.cbsId,
      subjectType: form.complaint,
      priorityType: form.importance,
      description: form.description,
    };

    createUnplannedOutage.mutate(
      {
        dataParams,
      },
      {
        onSuccess: () => {
          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
          keysToInvalidate.forEach((key) =>
            queryClient.invalidateQueries({ queryKey: key })
          );
        },
        onError: () => {
          showToast("İşlem Başarısız", "error");
        },
      }
    );

    setForm({
      city: "",
      district: "",
      neighborhood: "",
      cell: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
      stationId: "",
    });
    onClose();
  };
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={onSubmit}
      title={drawerValues?.title}
    >
      <div className="notification-drawer-forms-cotainer">
        <Tabs tabs={tabs} activeTab={activeTab} onTabClick={setActiveTab} />

        <div
          className="notification-drawer-forms-cotainer__content"
          // onSubmit={onSubmit}
        >
          {activeTab === "Address" ? (
            <div className="notification-drawer-forms-cotainer__content-adress">
              <SelectInput
                placeholder="İl seçiniz"
                label="İl"
                selected={form.city}
                setValue={(val: string | number) => updateForm("city", val)}
                options={cities ?? []}
              />
              <SelectInput
                placeholder="İlçe seçiniz"
                label="İlçe"
                selected={form.district}
                setValue={(val: string | number) => updateForm("district", val)}
                options={districts ?? []}
              />
              <SelectInput
                placeholder="Mahalle seçiniz"
                label="Mahalle"
                selected={form.neighborhood}
                setValue={(val: string | number) =>
                  updateForm("neighborhood", val)
                }
                options={neighborhoods ?? []}
              />
              <Input
                readOnly
                label="İstasyon"
                placeholder="İstasyon giriniz"
                value={form.stationId}
                onChange={(e) => updateForm("stationId", e.target.value)}
              />
              <SelectInput
                placeholder="Hücre seçiniz"
                label="Kesinti Noktaları"
                selected={form?.cbsId}
                setValue={(val: string | number) => updateForm("cbsId", val)}
                options={
                  (stationData &&
                    stationData?.length > 0 &&
                    stationData?.map(
                      (item: { ompName: string; cbsid: number }) => ({
                        displayName: item?.ompName,
                        value: item?.cbsid,
                        id: item?.cbsid,
                      })
                    )) ??
                  []
                }
                disabled={!stationData}
              />
              <Input
                readOnly
                label="CBS ID"
                placeholder="CBS ID giriniz"
                value={form.cbsId}
                // value={stationData?.find((item)=>(item?.cbsId))}
              />
              <SelectInput
                placeholder="Şikayet türü seçiniz"
                label="Şikayet Türü"
                selected={form.complaint}
                setValue={(val: string | number) =>
                  updateForm("complaint", val)
                }
                options={addressSelectOptions.sikayat ?? []}
              />
              <SelectInput
                placeholder="Önem derecesi seçiniz"
                label="Önem Derecesi"
                selected={form.importance}
                setValue={(val: string | number) =>
                  updateForm("importance", val)
                }
                options={addressSelectOptions.onem ?? []}
              />
              <TextArea
                label="Açıklama"
                placeholder="Metin giriniz"
                value={form.description}
                textAreaHandler={(e) =>
                  updateForm("description", e.target.value)
                }
              />
              <div className="info">
                <div className="info__icon">
                  <TableAlertSvg />
                </div>
                <div className="info__text">
                  <span>Şebekenin Son Versiyonuna Göre; </span>
                  <span>-‍Etkilenen Abone Sayısı: 490</span>
                  <span>-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="notification-drawer-forms-cotainer__content-omp">
              <Input
                label="CBS ID"
                placeholder="CBS ID giriniz"
                value={form.cbsId}
                onChange={(e) => updateForm("cbsId", e.target.value)}
              />
              <SelectInput
                placeholder="Şikayet türü seçiniz"
                label="Şikayet Türü"
                selected={form.complaint}
                setValue={(val: string | number) =>
                  updateForm("complaint", val)
                }
                options={ompSelectOptions?.sikayat ?? []}
              />
              <SelectInput
                placeholder="Önem derecesi seçiniz"
                label="Önem Derecesi"
                selected={form.importance}
                setValue={(val: string | number) =>
                  updateForm("importance", val)
                }
                options={ompSelectOptions?.onem ?? []}
              />
              <TextArea
                label="Açıklama"
                placeholder="Metin giriniz."
                value={form.description}
                textAreaHandler={(e) =>
                  updateForm("description", e.target.value)
                }
              />
              <div className="info">
                <div className="info__icon">
                  <TableAlertSvg />
                </div>
                <div className="info__text">
                  <span>Şebekenin Son Versiyonuna Göre; </span>
                  <span>-‍Etkilenen Abone Sayısı: 490</span>
                  <span>-Etkilenen Kofre Sayısı:120</span>
                </div>
              </div>
            </div>
          )}
          <button type="submit" style={{ display: "none" }} />
        </div>
      </div>
    </Drawer>
  );
};
