import { TableAlertSvg } from "@/assets/icons/table-alert-svg";
import Drawer from "@/components/ui/drawer/drawer";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import Tabs from "@/components/ui/tabs/tabs";
import { drawerFormsSelectOptions } from "@/helpers/data/notification";
import { useCreateUnplannedOutage } from "@/hooks/notifications";
import { useToast } from "@/providers/toast-provider";
import { useEffect, useState } from "react";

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
    { id: 1, title: "CBS ID", active: false, value: "OMP" },
  ];

  const addressSelectOptions = drawerFormsSelectOptions[0];
  const ompSelectOptions = drawerFormsSelectOptions[1];

  const [form, setForm] = useState({
    city: "",
    district: "",
    neighborhood: "",
    cell: "",
    complaint: "",
    importance: "",
    description: "",
    cbsId: "",
  });
  console.log("🚀 ~ DrawerForms ~ form:", form);
  useEffect(() => {
    setForm({
      city: "",
      district: "",
      neighborhood: "",
      cell: "",
      complaint: "",
      importance: "",
      description: "",
      cbsId: "",
    });
  }, [activeTab]);
  const updateForm = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };
  const { showToast } = useToast();

  const createUnplannedOutage = useCreateUnplannedOutage();
  const onSubmit = () => {
    let dataParams = {};
    const formData = { ...form };

    if (activeTab === "Address") {
      dataParams = {
        subjectType: form.complaint,
        priorityType: form.importance,
        description: form.description,
      };
    } else {
      console.log("Submitting OMP form", formData);
      dataParams = {
        subjectType: form.complaint,
        priorityType: form.importance,
        description: form.description,
      };
    }
    createUnplannedOutage.mutate(
      {
        dataParams,
        cbsId: form.cbsId,
      },
      {
        onSuccess: () => {
          showToast("İşleminiz başarıyla gerçekleştirilmiştir.", "success");
        },
      }
    );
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
                options={addressSelectOptions.il ?? []}
              />
              <SelectInput
                placeholder="İlçe seçiniz"
                label="İlçe"
                selected={form.district}
                setValue={(val: string | number) => updateForm("district", val)}
                options={addressSelectOptions.ilce ?? []}
              />
              <SelectInput
                placeholder="Mahalle seçiniz"
                label="Mahalle"
                selected={form.neighborhood}
                setValue={(val: string | number) =>
                  updateForm("neighborhood", val)
                }
                options={addressSelectOptions.mahale ?? []}
              />
              <Input
                readOnly
                label="İstasyon"
                placeholder="İstasyon giriniz"
                value={form.cbsId}
                onChange={(e) => updateForm("cbsId", e.target.value)}
              />
              <SelectInput
                placeholder="Hücre seçiniz"
                label="Kesinti Noktaları"
                selected={form.cell}
                setValue={(val: string | number) => updateForm("cell", val)}
                options={addressSelectOptions.hucre ?? []}
              />
              <Input
                readOnly
                label="CBS ID"
                placeholder="CBS ID giriniz"
                value={form.cbsId}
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
                onChange={(e) => updateForm("description", e.target.value)}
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
