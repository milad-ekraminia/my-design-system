import { useState } from "react";
import { ListSvg } from "@/assets/icons/list-svg";
import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";

import OutageOperationContent from "./outage-operation-content";
import OutageOperationSections from "./outage-operations-sections";
import { useDispatch } from "react-redux";
import { openDrawer } from "@/store/app/drawer-slice";
interface OperationsProps {
  selectedRows?: number[];
}
export const OutageOperations = ({ selectedRows = [] }: OperationsProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tableDrawer, setTableDrawer] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [drawerValues, setDrawerValues] = useState({
    title: "",
    type: "",
    formType: "",
  });
  const [modalValues, setModalValues] = useState<{
    title: string;
    description: string;
    type: string;
    text: JSX.Element | null;
  }>({
    title: "",
    description: "",
    type: "",
    text: null,
  });
  const dispatch = useDispatch();

  const [treeChartModal, setTreeChartModal] = useState(false);
  const [modalSize, setModalSize] = useState<"lg" | "full">("lg");
  const [cancelationStep, setCancelationStep] = useState(0);

  const closeDrawer = () => {
    setTreeChartModal(false);
  };
  const modalSizeHanlder = () => {
    setModalSize(modalSize == "lg" ? "full" : "lg");
  };

  const handleCancel = () => {
    setCancelationStep(0);

    setIsModalOpen(false);
  };

  const handleCloseModal = () => {
    setCancelationStep(0);

    setIsModalOpen(false);
    setModalValues({ title: "", description: "", type: "", text: null });
  };

  const handleConfirm = () => {
    if (cancelationStep == 0 && modalValues.type === "cancel-notif") {
      setCancelationStep(1);
    } else {
      setCancelationStep(0);
      setIsModalOpen(false);
    }
  };

  const optionsHandler = (option: string) => {
    console.log("🚀 ~ optionsHandler ~ option:", option);
    switch (option) {
      case "cancel-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Kesinti İptali",
          description:
            selectedRows?.length > 1
              ? "Seçili kesinti veya kesintiler iptal edilecektir. Bu kesintilere bağlı bildirimler açığa çıkacaktır.Onaylıyor musunuz?"
              : "",
          type: "cancel-notif",
          text: (
            <>
              <button
                type="button"
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(
                    openDrawer({ title: "TBC524", type: "outage" })
                  );
                  handleCloseModal();
                }}
              >
                84832
              </button>{" "}
              numaralı kesinti iptal edilecektir. Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "archive-notif":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Kesintiyi Arşivle",
          description:
            selectedRows?.length > 1
              ? "Seçtiğiniz kesintiler arşivlenecektir. Onaylıyor musunuz?"
              : "",
          type: "archive-notif",
          text: (
            <>
              Seçtiğiniz
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                12345
              </button>
              numaralı kesinti arşivlenecektir.Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "tree":
        setTreeChartModal(!treeChartModal);
        break;
      case "data":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "TBC524",
          type: "data",
          formType: "",
        });
        break;
      case "energy":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Kesintiye Enerji Ver",
          type: "energy",
          formType: "",
        });
        break;
      case "redirect-outage":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Kesintiyi Farklı Birime Yönlendir",
          type: "redirect-outage",
          formType: "",
        });
        break;
      case "planned-outage":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Planlı Kesintiyi Onayla",
          description:
            selectedRows?.length > 1
              ? "Seçtiğiniz planlı kesintiler onaylanacaktır. Onaylıyor musunuz?"
              : "",
          type: "planned-outage",
          text: (
            <>
              Seçtiğiniz
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                12345
              </button>{" "}
              numaralı planlı kesinti onaylanacaktır.Onaylıyor musunuz?
            </>
          ),
        });
        break;
      case "sms":
        setIsModalOpen(!isModalOpen);
        setModalValues({
          title: "Manuel SMS Gönder",
          description: "",
          type: "sms",
          text: (
            <>
              Seçtiğiniz
              <button
                className="operation-notif-body__item-id"
                onClick={(e) => {
                  e.stopPropagation();

                  dispatch(openDrawer({ title: "TBC524", type: "outage" }));
                  handleCloseModal();
                }}
              >
                12345
              </button>{" "}
              numaralı kesinti için manuel SMS gönderilecektir.Onaylıyor
              musunuz?
            </>
          ),
        });
        break;
    }
  };
  return (
    <>
      <DropdownWrapper
        title={
          <div className="operation-title">
            <span className="">Operasyonlar</span>
            <div className="operation-title-amount">
              {selectedRows.length > 0 ? selectedRows.length : ""} Kesinti
            </div>
          </div>
        }
        toggleBtn={
          <Button onClick={() => {}} variant="secondary" leftIcon={<ListSvg />}>
            <span className="">Operasyonlar</span>
          </Button>
        }
        closeButton={true}
        leftOffset="-100px"
      >
        <OutageOperationContent
          optionsHandler={optionsHandler}
          selectedRows={selectedRows}
          setTableDrawer={setTableDrawer}
          tableDrawer={tableDrawer}
          setDrawerValues={setDrawerValues}
          setIsDrawerOpen={setIsDrawerOpen}
          isDrawerOpen={isDrawerOpen}
        />
      </DropdownWrapper>
      <OutageOperationSections
        selectedRows={selectedRows}
        isModalOpen={isModalOpen}
        isDrawerOpen={isDrawerOpen}
        tableDrawer={tableDrawer}
        treeChartModal={treeChartModal}
        drawerValues={drawerValues}
        modalValues={modalValues}
        modalSize={modalSize}
        setTableDrawer={setTableDrawer}
        setIsDrawerOpen={setIsDrawerOpen}
        handleCloseModal={handleCloseModal}
        handleConfirm={handleConfirm}
        handleCancel={handleCancel}
        modalSizeHanlder={modalSizeHanlder}
        closeDrawer={closeDrawer}
        cancelationStep={cancelationStep}
      />
    </>
  );
};
