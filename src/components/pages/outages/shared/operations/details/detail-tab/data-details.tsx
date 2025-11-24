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
import {
  DetailKeyValueList,
  DetailItem,
} from "@/components/ui/detail-key-value-list/detail-key-value-list";

const DataDetails = ({ data, isDetailLoading, drawerType }: any) => {
  const [showModal, setShowModal] = useState(false);
  const { t } = useTranslation();

  const { data: addressData, isLoading } = useDetailLocation({
    stationId: data?.stationId,
  });

  if (isDetailLoading || isLoading) return <Loader />;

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
          <div className="data-details__item-body">
            <DetailKeyValueList
              columns={2}
              items={detailsOutageData?.map((cfg): DetailItem => {
                let returnedValue = data?.[cfg?.value];
                if (returnedValue) {
                  if (cfg?.value === "outageStatusTypeId") {
                    if (drawerType == "plannedOutage") {
                      returnedValue = PlannedOutageStatusTypes[returnedValue];
                    } else {
                      returnedValue = OutageStatusTypes[returnedValue];
                    }
                  }
                  if (cfg?.value === "subjectTypeId") {
                    returnedValue = SubjectTypes[returnedValue];
                  }
                  if (cfg?.value === "outageReasonTypeId") {
                    returnedValue = OutageReasonTypes[returnedValue];
                  }
                  if (cfg?.value === "outageCauseTypeId") {
                    returnedValue = OutageCauseTypes[returnedValue];
                  }
                }
                return {
                  label: cfg?.title ?? "",
                  labelSlot: <DetailHoverTable item={cfg} />,
                  value: t(`Enum.${returnedValue}`, {
                    defaultValue: returnedValue ?? "-",
                  }),
                };
              })}
            />
          </div>
        </div>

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
                // className="header-action"
                className={getClassNames("header-action", [
                  [data?.outageStatusTypeId != 1, "disabled"],
                ])}
                onClick={() => {
                  setShowModal(true);
                }}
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
          <div className="data-details__item-body">
            <div style={{ width: "50%" }}>
            <DetailKeyValueList
              columns={1}
              items={detailsLocationData?.map((cfg): DetailItem => {
                const returnedValue =
                  addressData?.responseList?.[0]?.[cfg?.value];
                return {
                  label: cfg?.title ?? "",
                  value: returnedValue ?? "-",
                  };
                })}
              />
            </div>
          </div>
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
