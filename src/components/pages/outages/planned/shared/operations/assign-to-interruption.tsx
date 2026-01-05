import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { ConditionTypes } from "@/helpers/outage-tooltip-handler";
interface AssignToInterruptionProps {
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setDrawerValues: React.Dispatch<
    React.SetStateAction<{
      title: string;
      type: string;
      formType: string;
      description?: string;
    }>
  >;
  isDrawerOpen: boolean;
  selectedRows: number[];
  tooltipHandler: (
    condition: ConditionTypes,
    selectLength: number
  ) => string | undefined;
}
const AssignToInterruption = ({
  setDrawerValues,
  setIsDrawerOpen,
  isDrawerOpen,
  selectedRows,
  tooltipHandler,
}: AssignToInterruptionProps) => {
  const optionsHandler = () => {
    setIsDrawerOpen(!isDrawerOpen);
    setDrawerValues({
      title: "Planlı Kesinti Oluştur",
      formType: "planlı",
      type: "form",
    });
  };

  return (
    <button
      className={getClassNames("menu-item", [
        [selectedRows?.length != 0, "disabled"],
        [selectedRows?.length != 0, "bottom-disabled"],
      ])}
      disabled={selectedRows?.length != 0}
      onClick={() => {
        optionsHandler();
      }}
    >
      <div className="menu-item__tooltip-bottom">
        <span>{tooltipHandler("zero", selectedRows?.length)}</span>
      </div>
      <div className="menu-item-text">
        <div className="menu-item-text-title">
          <AddCalenderSvg stroke="var(--fg-tertiary-600)" />
          <span>Planlı Kesinti Oluştur</span>
        </div>
      </div>
    </button>
  );
};

export default AssignToInterruption;
