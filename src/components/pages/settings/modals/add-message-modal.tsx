import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import {
  plannedSmsTabs,
  scheduledSmsPlaceholders,
  unPlannedSmsTabs,
  unScheduledSmsPlaceholders,
} from "@/helpers/data/settings";
import { useEffect, useState } from "react";
interface AddMessageModalProps {
  type: string;
  item?: any;
}
export const AddMessageModal = ({ type, item }: AddMessageModalProps) => {
  const [values, setValues] = useState({
    category: "",
    title: "",
    text: "",
  });
  const selectOptions: any =
    type == "planned" ? plannedSmsTabs : unPlannedSmsTabs;
  console.log("🚀 ~ AddMessageModal ~ selectOptions:", selectOptions);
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
  useEffect(() => {
    if (item) {
      setValues({
        category: item?.messageChannelTypeId,
        title: type !== "planned" ? item?.title ?? "" : "", // set baslik only if not planned
        text: item?.content,
      });
    }
  }, []);
  return (
    <div className="add-message-modal">
      <SelectInput
        placeholder="Şablon seçiniz"
        label="Şablon"
        selected={values?.category}
        setValue={(value: string | number) =>
          selectInputHandler(value, "category")
        }
        options={selectOptions?.map((item: any) => {
          return { ...item, displayName: item?.title };
        })}
      />
      {type != "planned" ? (
        <Input
          label="Başlık"
          placeholder="Başlık giriniz"
          value={values?.title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            selectInputHandler(e.target.value, "title")
          }
        />
      ) : null}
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
