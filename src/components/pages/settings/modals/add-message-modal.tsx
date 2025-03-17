import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import {
  scheduledSmsPlaceholders,
  unScheduledSmsPlaceholders,
} from "@/helpers/data/settings";
import { useState } from "react";
interface AddMessageModalProps {
  type: string;
}
export const AddMessageModal = ({ type }: AddMessageModalProps) => {
  const [values, setValues] = useState({
    sablon: "",
    başlık: "",
    text: "",
  });
  const selectOptions = [
    {
      displayName: "Başladı",
      value: 1,
      id: 1,
    },
    {
      displayName: "Tamamlandı",
      value: 2,
      id: 2,
    },
    {
      displayName: "Güncellendi",
      value: 3,
      id: 3,
    },
    {
      displayName: "İptal Edildi",
      value: 4,
      id: 4,
    },
    {
      displayName: "Planlandı",
      value: 5,
      id: 5,
    },
  ];
  //   will fix type after api
  const selectInputHandler = (data: string | number, type: string) => {
    // todo use values later
    setValues((prev) => {
      return {
        ...prev,
        [type]: data,
      };
    });
  };
  const textAreaHandler = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = event.target;
    setValues((prev) => {
      return {
        ...prev,
        text: value,
      };
    });
  };
  const placeholderItemsHandler = (item: string) => {
    setValues((prev) => {
      return {
        ...prev,
        text: prev.text + item,
      };
    });
  };
  return (
    <div className="add-message-modal">
      <SelectInput
        placeholder="Şablon seçiniz"
        label="Şablon"
        setValue={(value: string | number) =>
          selectInputHandler(value, "sablon")
        }
        options={selectOptions}
      />
      <Input
        label="Başlık"
        placeholder="Başlık giriniz"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          selectInputHandler(e.target.value, "başlık")
        }
      />
      <TextArea
        label="Mesaj Metni"
        placeholder="Metin giriniz"
        rows={4}
        textAreaHandler={textAreaHandler}
        placeholderItemsHandler={placeholderItemsHandler}
        placeholderItems={
          type === "unPlanned"
            ? unScheduledSmsPlaceholders
            : scheduledSmsPlaceholders
        }
        value={values.text}
      />
    </div>
  );
};
