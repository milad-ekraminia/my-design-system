import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import "./accordion.scss";
import { getClassNames } from "@/helpers/get-class-names";
import { useState } from "react";

interface kesintiMockDataType {
  kesintiNumber: number;
  ompId: number;
  gisId: number;
  kesintiStartDate: string;
  kesintiEndDate: string;
}

interface AccordionProps {
  data: kesintiMockDataType;
  setActiveStep: (index: number) => void;
}

const Accordion = ({ data, setActiveStep }: AccordionProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isSelected, setIsSelected] = useState<boolean>(false);
  const toggleAccordion = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleCardSelect = (cardId: number) => {
    setActiveStep(cardId);
    setIsSelected((prev) => !prev);
  };

  return (
    <button
      onClick={() => handleCardSelect(data.kesintiNumber)}
      className={getClassNames("accordion", [[isSelected, "active"]])}
    >
      <div className="header">
        <div className="label">
          <h3 className={getClassNames("title", [[isSelected, "active"]])}>
            Kesinti Numarası:
          </h3>
          <p className={getClassNames("description", [[isSelected, "active"]])}>
            {data?.kesintiNumber ?? ""}
          </p>
        </div>
        <button
          onClick={toggleAccordion}
          className={getClassNames("icon", [[isExpanded, "expanded"]])}
        >
          <ChevronDownSvg />
        </button>
      </div>
      <ul
        className={getClassNames("details-container", [
          [isExpanded, "expanded"],
        ])}
      >
        <li className="detail">
          <h5
            className={getClassNames("detail-title", [[isSelected, "active"]])}
          >
            OMP ID
          </h5>
          <p
            className={getClassNames("detail-value", [[isSelected, "active"]])}
          >
            {data?.ompId ?? ""}
          </p>
        </li>
        <li className="detail">
          <h5
            className={getClassNames("detail-title", [[isSelected, "active"]])}
          >
            GIS ID
          </h5>
          <p
            className={getClassNames("detail-value", [[isSelected, "active"]])}
          >
            {data?.gisId ?? ""}
          </p>
        </li>
        <li className="detail">
          <h5
            className={getClassNames("detail-title", [[isSelected, "active"]])}
          >
            Kesinti Başlangıç
          </h5>
          <p
            className={getClassNames("detail-value", [[isSelected, "active"]])}
          >
            {data?.kesintiStartDate ?? ""}
          </p>
        </li>
        <li className="detail">
          <h5
            className={getClassNames("detail-title", [[isSelected, "active"]])}
          >
            Kesinti Bitiş
          </h5>
          <p
            className={getClassNames("detail-value", [[isSelected, "active"]])}
          >
            {data?.kesintiEndDate ?? ""}
          </p>
        </li>
      </ul>
    </button>
  );
};

export default Accordion;
