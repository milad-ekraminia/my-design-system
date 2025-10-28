import { Button } from "@/components/ui/button/button";
import { DropdownWrapper } from "@/components/ui/dropdown/dropdown-wrapper/drop-down-wrapper";
import { SettingSvg } from "@/assets/icons/setting-svg";
import React from "react";

interface ActionButton {
  label?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?:
    | "secondary"
    | "primary"
    | "tertiary"
    | "full"
    | "danger"
    | "rounded"
    | "secondary-color";
  disabled?: boolean;
  show?: boolean;
}

interface DropdownAction {
  title: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
  leftOffset?: string;
  show?: boolean;

}

interface GlobalTableHeaderProps {
  title: string;
  actions?: ActionButton[];
  dropdowns?: DropdownAction[];
}

export const GlobalTableHeader: React.FC<GlobalTableHeaderProps> = ({
  title,
  actions = [],
  dropdowns = [],
}) => {
    console.log("🚀 ~ GlobalTableHeader ~ dropdowns:", dropdowns);

  return (
    <div className="table-wrapper__headeerr">
      <span className="table-wrapper__headeerr-title">{title}</span>

      <div className="table-wrapper__headeerr-actions">
        {actions
          .filter((a) => a.show !== false)
          .map((action, i) => (
            <Button
              key={i}
              onClick={action.onClick}
              leftIcon={action.icon}
              variant={action.variant || "secondary"}
              disabled={action.disabled}
            >
              {action.label}
            </Button>
          ))}

        {dropdowns
          .filter((d) => d?.show !== false)
          .map((dropdown) => (
            <DropdownWrapper
              key={dropdown?.title}
              title={dropdown?.title}
              toggleBtn={
                <Button
                  leftIcon={dropdown?.icon || <SettingSvg />}
                  variant="secondary"
                />
              }
              closeButton={true}
              leftOffset={dropdown?.leftOffset || "-280px"}
            >
              {dropdown?.content}
            </DropdownWrapper>
          ))}
      </div>
    </div>
  );
};
