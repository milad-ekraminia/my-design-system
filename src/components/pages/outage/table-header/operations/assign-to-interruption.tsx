import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { NoPowerSvg } from "@/assets/icons/no-power-svg";
import { useState } from "react";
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
}
const AssignToInterruption = ({
  setDrawerValues,
  setIsDrawerOpen,
  isDrawerOpen,
}: AssignToInterruptionProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(true);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  const optionsHandler = (option: string) => {
    switch (option) {
      case "Plansız":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Plansız Kesinti Oluştur",
          formType: "plansız",
          type: "form",
        });
        break;
      case "Planlı":
        setIsDrawerOpen(!isDrawerOpen);
        setDrawerValues({
          title: "Planlı Kesinti Oluştur",
          formType: "planlı",
          type: "form",
        });
        break;
    }
  };
  return (
    <button className="menu-item" onClick={toggleDropdown}>
      <div className={`menu-item-text ${isDropdownOpen ? "active" : ""}`}>
        <div className="menu-item-text-title">
          <NoPowerSvg />
          <span>Kesinti Oluştur</span>
        </div>
        <span className={`icon ${isDropdownOpen ? "open" : ""}`}>
          <ChevronDownSvg />
        </span>
      </div>
      {isDropdownOpen && (
        <div className="dropdown">
          <button
            className="dropdown-item"
            onClick={() => {
              optionsHandler("Plansız");
            }}
          >
            <MinusCalenderSvg />
            <span>Plansız Kesinti Oluştur</span>
          </button>
          <button
            className="dropdown-item "
            onClick={() => {
              optionsHandler("Planlı");
            }}
          >
            <AddCalenderSvg stroke="#475467" />
            <span>Planlı Kesinti Oluştur</span>
          </button>
        </div>
      )}
    </button>
  );
};

export default AssignToInterruption;
