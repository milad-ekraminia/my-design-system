import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useState } from "react";
import { Link } from "react-router-dom";

interface AccordionProps {
  isSelected: boolean;
  item?: any;
  icon?: any;
  pathname?: any;
  isActive?: any;
}

const ItemAccordion = ({
  item,
  isSelected,
  icon,
  pathname,
  isActive,
  
}: AccordionProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const toggleAccordion = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsExpanded((prev) => !prev);
  };

  return (
    <button
      className={getClassNames("sidebar-accordion", [[isSelected, "active"]])}
      type="button"
    >
      <div
        className={getClassNames("accordion__header", [[isActive, "active"]])}
        onClick={toggleAccordion}
      >
        <div className="label">
          <h3 className={getClassNames("title", [[isActive, "active"]])}>
            {icon}
            {item?.title}
          </h3>
        </div>
        <button className={getClassNames("icon", [[isExpanded, "expanded"]])}>
          <ChevronDownSvg />
        </button>
      </div>
      <ul
        className={getClassNames("accordion__details", [
          [isExpanded, "expanded"],
        ])}
      >
        {item?.children?.length > 0 &&
          item?.children?.map((child: any) => (
            <li className="accordion__details-item" key={item?.id}>
              <Link
                key={child?.id}
                to={child?.route}
                className={getClassNames("accordion__details-item-item", [
                  [child?.route == pathname, "isActive"],
                ])}
              >
                <span>{child?.title}</span>
              </Link>
            </li>
          ))}
      </ul>
    </button>
  );
};

export default ItemAccordion;
