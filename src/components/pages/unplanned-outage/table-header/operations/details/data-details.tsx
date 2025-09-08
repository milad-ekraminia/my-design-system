import { AlertSvg } from "@/assets/icons/alert-svg";
import { PinSvg } from "@/assets/icons/pin-svg";
import { detailsLocationData, detailsOutageData } from "@/helpers/data/outage";
import { useState } from "react";
import { Loader } from "@/components/ui/loader/loader";
import { OutageStatusTypes } from "@/definitions/enum";
import { useTranslation } from "react-i18next";
import { useDetailLocation } from "@/hooks/outage/use-detail-location";
import { DetailHoverTable } from "@/components/pages/planned-outage/table-header/operations/details/detail-hover-table";
import { EditPenSvg } from "@/assets/icons/edit-pen-svg";
import { EditDataDetail } from "@/components/pages/planned-outage/table-header/operations/details/edit-data-detail";
import { getClassNames } from "@/helpers/get-class-names";

const DataDetails = ({ data, isDetailLoading }: any) => {
  const [showModal, setShowModal] = useState(false);

  const { t } = useTranslation();
  const { data: addressData, isLoading } = useDetailLocation({
    stationId: data?.stationId,
  });
    console.log(
      "🚀 ~ DataDetails ~ DataDetails.stationId:",
      data
    );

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
                  returnedValue = OutageStatusTypes[returnedValue];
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
        addressData={addressData}
        data={data}
      />
    </>
  );
};

export default DataDetails;
