import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import "./accordion.scss";
import { getClassNames } from "@/helpers/get-class-names";
import { useState } from "react";

interface DetalisTitlesTypes {
  title: string;
  value: string;
  id: number;
}
interface AccordionProps {
  title: string;
  description: string;
}
const Accordion = ({ title, description }: AccordionProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const toggleAccordion = () => {
    setIsExpanded((prev) => !prev);
  };
  const detalisTitles: DetalisTitlesTypes[] = [
    { title: "OMP ID", value: "123456789", id: 1 },
    { title: "GIS ID", value: "123456789", id: 2 },
    { title: "Kesinti Başlangıç", value: "123456789", id: 3 },
    { title: "Kesinti Bitiş", value: "123456789", id: 4 },
  ];
  return (
    <button onClick={() => console.log("first")} className="accordion">
      <div className="header">
        <div className="label">
          <h3 className="title">{title}:</h3>
          <p className="description">{description}</p>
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
        {detalisTitles.map((item: DetalisTitlesTypes) => {
          return (
            <li key={item.id} className="detail">
              <h5 className="detail-title">{item.title}</h5>
              <p className="detail-value">{item.value}</p>
            </li>
          );
        })}
      </ul>
    </button>
  );
};

export default Accordion;
