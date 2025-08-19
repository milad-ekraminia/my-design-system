import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/input/select-input/select-input";
import { TextArea } from "@/components/ui/input/textarea/textarea";
import {
  commonFieldsPlaceholders,
  placeholderMap,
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
    placeholderIds: [] as number[], 
  });
  console.log("🚀 ~ AddMessageModal ~ values:", values)
  const selectOptions: any =
    type == "planned" ? plannedSmsTabs : unPlannedSmsTabs;
  const selectInputHandler = (data: string | number, type: string) => {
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
  const placeholderItemsHandler = (item: { id: number; label: string }) => {
    setValues((prev) => {
      return {
        ...prev,
        text: prev.text + item.label, // append label
        placeholderIds: [...prev.placeholderIds, item.id], // push id
      };
    });
  };

  useEffect(() => {
    if (item) {
      // find which placeholders exist in the content
      const foundIds = Object.entries(placeholderMap)
        .filter(([placeholder]) => item?.content?.includes(placeholder))
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        .map(([_, id]) => id);

      setValues((prev) => ({
        ...prev,
        category: item?.messageChannelTypeId ?? "",
        title: type !== "planned" ? item?.title ?? "" : "",
        text: item?.content ?? "",
        placeholderIds: foundIds, // ✅ auto sync with text
      }));
    }
  }, [item, type]);
  const placeHolderOptions: any[] = [
    ...commonFieldsPlaceholders,
    ...(type === "unPlanned"
      ? unScheduledSmsPlaceholders
      : scheduledSmsPlaceholders),
  ];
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
        placeholderItems={placeHolderOptions}
        value={values.text}
      />
    </div>
  );
};
