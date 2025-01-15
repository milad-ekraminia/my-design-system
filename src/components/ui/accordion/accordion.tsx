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

const Accordion = ({ data }: { data: kesintiMockDataType }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const toggleAccordion = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <button onClick={() => console.log("first")} className="accordion">
      <div className="header">
        <div className="label">
          <h3 className="title">Kesinti Numarası:</h3>
          <p className="description">{data?.kesintiNumber ?? ""}</p>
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
          <h5 className="detail-title">OMP ID</h5>
          <p className="detail-value">{data?.ompId ?? ""}</p>
        </li>
        <li className="detail">
          <h5 className="detail-title">GIS ID</h5>
          <p className="detail-value">{data?.gisId ?? ""}</p>
        </li>
        <li className="detail">
          <h5 className="detail-title">Kesinti Başlangıç</h5>
          <p className="detail-value">{data?.kesintiStartDate ?? ""}</p>
        </li>
        <li className="detail">
          <h5 className="detail-title">Kesinti Bitiş</h5>
          <p className="detail-value">{data?.kesintiEndDate ?? ""}</p>
        </li>
      </ul>
    </button>
  );
};

export default Accordion;
