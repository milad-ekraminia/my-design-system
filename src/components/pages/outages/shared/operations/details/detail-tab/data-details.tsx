import { AlertSvg } from "@/assets/icons/alert-svg";
import { PinSvg } from "@/assets/icons/pin-svg";
import { detailsLocationData, detailsOutageData } from "@/helpers/data/outage";
import { useState } from "react";
import { Loader } from "@/components/ui/loader/loader";
import {
  OutageCauseTypes,
  OutageReasonTypes,
  OutageStatusTypes,
  PlannedOutageStatusTypes,
  SubjectTypes,
} from "@/definitions/enum";
import { useTranslation } from "react-i18next";
import { useDetailLocation } from "@/hooks/outage/use-detail-location";
import { EditPenSvg } from "@/assets/icons/edit-pen-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { DetailHoverTable } from "./detail-hover-table";
import { EditDataDetail } from "./edit-data-details";
import { DetailKeyValueList } from "@/components/ui/detail-key-value-list/detail-key-value-list";

const DataDetails = ({ data, isDetailLoading, drawerType }: any) => {
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();

  const { data: addressData, isLoading } = useDetailLocation({
    stationId: data?.stationId,
  });

  if (isDetailLoading || isLoading) return <Loader />;

  // Build Kesinti Detayları list
  const outageItems = detailsOutageData.map((item) => {
    let returnedValue = data?.[item.value];

    if (returnedValue) {
      if (item.value === "outageStatusTypeId") {
        returnedValue =
          drawerType === "plannedOutage"
            ? PlannedOutageStatusTypes[returnedValue]
            : OutageStatusTypes[returnedValue];
      }
      if (item.value === "subjectTypeId") {
        returnedValue = SubjectTypes[returnedValue];
      }
      if (item.value === "outageReasonTypeId") {
        returnedValue = OutageReasonTypes[returnedValue];
      }
      if (item.value === "outageCauseTypeId") {
        returnedValue = OutageCauseTypes[returnedValue];
      }
    }

    return {
      label: item.title,
      value: t(`Enum.${returnedValue}`, {
        defaultValue: returnedValue ?? "-",
      }),
      labelSlot: <DetailHoverTable item={item} />,
    };
  });

  // Build Lokasyon list
  const locationItems = detailsLocationData.map((item) => ({
    label: item.title,
    value: addressData?.responseList?.[0]?.[item.value] ?? "-",
  }));

  return (
    <>
      <div className="data-details">
        {/* Kesinti Detayları */}
        <div className="data-details__item">
          <div className="data-details__item-header">
            <div className="icon">
              <AlertSvg stroke="#1570EF" />
            </div>
            <span className="title">Kesinti Detayları</span>
          </div>

          <DetailKeyValueList items={outageItems} className="details-section" />
        </div>

        {/* Lokasyon Detayları */}
        <div className="data-details__item">
          <div className="data-details__item-header">
            <div className="data-details__item-header-with-action">
              <div className="header-title">
                <div className="icon">
                  <PinSvg stroke="#1570EF" />
                </div>
                <span className="title">Lokasyon Detayları</span>
              </div>

              <button
                className={getClassNames("header-action", [
                  [data?.outageStatusTypeId != 1, "disabled"],
                ])}
                onClick={() => setShowModal(true)}
                disabled={data?.outageStatusTypeId != 1}
              >
                <EditPenSvg
                  stroke={data?.outageStatusTypeId != 1 ? "#98A2B3" : undefined}
                />
                <span>Düzenle</span>

                <div className="header-action-tooltip">
                  <span className="text">
                    Sadece aktif kesintilerin adres bilgisi düzenlenebilir.
                  </span>
                </div>
              </button>
            </div>
          </div>

          <DetailKeyValueList
            items={locationItems}
            className="details-section"
          />
        </div>
      </div>

      <EditDataDetail
        setShowEdit={setShowModal}
        showEdit={showModal}
        data={data}
        addressData={addressData}
      />
    </>
  );
};

export default DataDetails;
