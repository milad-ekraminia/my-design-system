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
import { useLocation } from "react-router-dom";

const DataDetails = ({ data, isDetailLoading }: any) => {
  const [showModal, setShowModal] = useState(false);
  const currentPage = useLocation();
  const { t } = useTranslation();
  const { data: addressData, isLoading } = useDetailLocation({
    stationId: data?.stationId,
  });
  return isDetailLoading || isLoading ? (
    <Loader />
  ) : (
    <>
      <div className="data-details">
        <div className="data-details__item">
          <div className="data-details__item-header">
            <div className="icon">
              <AlertSvg stroke="#1570EF" />
            </div>
            <span className="title">Kesinti Detayları</span>
          </div>
          <div className="data-details__item-body">
            {detailsOutageData?.map((item) => {
              let returnedValue = data?.[item?.value];
              if (returnedValue) {
                if (item?.value === "outageStatusTypeId") {
                  // !TODO: Refactor this later
                  if (currentPage.pathname === "/planli-kesintiler")
                    returnedValue = PlannedOutageStatusTypes[returnedValue];
                  else returnedValue = OutageStatusTypes[returnedValue];
                }
                if (item?.value === "subjectTypeId") {
                  returnedValue = SubjectTypes[returnedValue];
                }
                if (item?.value === "outageReasonTypeId") {
                  returnedValue = OutageReasonTypes[returnedValue];
                }
                if (item?.value === "outageCauseTypeId") {
                  returnedValue = OutageCauseTypes[returnedValue];
                }
              }
              return (
                <div className="item" key={item?.id}>
                  <div className="title">
                    <span>{item?.title}</span>
                    <DetailHoverTable item={item} />
                  </div>
                  <span>
                    {t(`Enum.${returnedValue}`, {
                      defaultValue: returnedValue ?? "-",
                    })}
                  </span>
                </div>
              );
            })}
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
            {detailsLocationData?.map((item) => {
              const returnedValue =
                addressData?.responseList?.[0]?.[item?.value];
              return (
                <div className="item" key={item?.id}>
                  <span className="title">{item?.title}</span>
                  <span className="value">{returnedValue ?? "-"}</span>
                </div>
              );
            })}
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
