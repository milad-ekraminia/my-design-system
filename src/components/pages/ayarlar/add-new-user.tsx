import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import { Input } from "@/components/ui/input/Input";
import SelectInput from "@/components/ui/select-input/select-input";
import { ayarlarAddNewUserRegions } from "@/helpers/data/ayarlar";
import { useState } from "react";

export const AddNewUser = () => {
  const [values, setValues] = useState({
    adi: "",
    soyadı: "",
    kullanıcıAdı: "",
    ePosta: "",
    phone: "",
    test1: "",
    region: -1,
    regionChildren: -1,
    test5: "",
  });
  const [chosenRegionList, setChosenRegionList] = useState<
    { region: number; regionChildren: number }[]
  >([]);
  const selectInputHandler = (data: any, type: string) => {
    setValues((prev) => {
      return {
        ...prev,
        [type]: data,
      };
    });
  };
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
  const addRegionHandler = () => {
    if (!values.region || !values.regionChildren) return;
    setChosenRegionList([
      ...chosenRegionList,
      { region: values.region, regionChildren: values.regionChildren },
    ]);
  };
  console.log(chosenRegionList);
  return (
    <div className="add-new-user-wrapper">
      <div className="add-new-user-wrapper__form">
        <div className="row-inputs">
          <Input
            label="Adı"
            placeholder="Adı girin"
            onChange={(e) => selectInputHandler(e, "adi")}
          />
          <Input
            label="Soyadı"
            placeholder="Soyadı girin"
            onChange={(e) => selectInputHandler(e, "soyadi")}
          />
        </div>
        <Input
          label="Kullanıcı Adı"
          placeholder="Kullanıcı Adını girin"
          onChange={(e) => selectInputHandler(e, "kulanciAdi")}
        />
        <div className="row-inputs">
          <Input
            label="E-Posta"
            placeholder="E-Posta girin"
            onChange={(e) => selectInputHandler(e, "ePosta")}
          />
          <Input
            label="Telefon"
            placeholder="Telefon girin"
            onChange={(e) => selectInputHandler(e, "phone")}
          />
        </div>
        <SelectInput
          placeholder="Statü seçin"
          label="Statü"
          setValue={(e: HTMLInputElement) => selectInputHandler(e, "test1")}
          options={selectOptions}
        />
        <h4 className="">Birim</h4>
        <div className="row-inputs">
          <SelectInput
            placeholder="Diyarbakır"
            label="İl"
            setValue={(e: HTMLInputElement) => selectInputHandler(e, "region")}
            options={ayarlarAddNewUserRegions}
          />
          <SelectInput
            placeholder="İlçe"
            label="Yenişehir"
            setValue={(e: HTMLInputElement) =>
              selectInputHandler(e, "regionChildren")
            }
            options={
              ayarlarAddNewUserRegions.find(
                (item) => item.value == values.region
              )?.childrens ?? []
            }
          />

          <Button
            variant="secondary"
            leftIcon={<AddPlusSvg stroke="#344054" />}
            onClick={addRegionHandler}
          />
        </div>
        {chosenRegionList.length > 0 &&
          chosenRegionList?.map((region) => (
            <div className="row-inputs" key={region["region"]}>
              <div className="">
                <span className="">
                  {
                    ayarlarAddNewUserRegions.find(
                      (item) => item.value == region["region"]
                    )?.displayName
                  }
                </span>
                <span className="">
                  {
                    ayarlarAddNewUserRegions
                      .find((item) => item.value == region["region"])
                      ?.childrens?.find(
                        (item) => item.value == region["regionChildren"]
                      )?.displayName
                  }
                </span>
              </div>
              <Button
                variant="secondary"
                leftIcon={<TrashSvg stroke="#344054" />}
              />
            </div>
          ))}
        <SelectInput
          placeholder="Roller"
          label="Kullanıcı rolünü seçin"
          setValue={(e: HTMLInputElement) => selectInputHandler(e, "test5")}
          options={selectOptions}
        />
      </div>
    </div>
  );
};
