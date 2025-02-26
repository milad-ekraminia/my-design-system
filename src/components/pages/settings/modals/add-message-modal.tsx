import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import { useState } from "react";

export const AddMessageModal = () => {
  const [values, setValues] = useState({
    sablon: "",
    başlık: "",
    text: "",
  });
  const selectOptions = [
    {
      displayName: "Test 1",
      value: 1,
      id: 1,
    },
    {
      displayName: "Test 2",
      value: 2,
      id: 2,
    },
    {
      displayName: "Test 3",
      value: 3,
      id: 3,
    },
  ];
  //   will fix type after api
  const selectInputHandler = (data: string | number, type: string) => {
    // todo use values later
    console.log(values);
    setValues((prev) => {
      return {
        ...prev,
        [type]: data,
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
      <TextArea label="Mesaj Metni" placeholder="Metin giriniz" rows={4} />
    </div>
  );
};
