import { BellRingingSvg } from "@/assets/icons/bell-ringing-svg";
import { ChevronDownSvg } from "@/assets/icons/chevron-down-svg";
import { Checkbox } from "@/components/ui/check-box/check-box";
import { getClassNames } from "@/helpers/get-class-names";
import { useState } from "react";

export const PermissionItem = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="permission-item">
      <div className="item-header">
        <div className="title">
          <BellRingingSvg stroke="#1570EF" />
          <span className="">Bildirimler</span>
        </div>
        <div className="action">
          <div className="active-count">5/5 Yetki</div>
          <Checkbox onChange={() => {}} checked={false} />
          <button onClick={() => setIsExpanded(!isExpanded)}>
            <ChevronDownSvg />
          </button>
        </div>
      </div>
      <div
        className={getClassNames("dropdown-sub-items", [
          [isExpanded, "expanded"],
        ])}
      >
        <div className="sub-items">
          <div className="sub-item">
            <span className="title">Bildirimleri listele</span>
            <Checkbox onChange={() => {}} checked={false} />
          </div>
          <div className="sub-item">
            <span className="title">Bildirimleri listele</span>
            <Checkbox onChange={() => {}} checked={false} />
          </div>
          <div className="sub-item">
            <span className="title">Bildirimleri listele</span>
            <Checkbox onChange={() => {}} checked={false} />
          </div>
        </div>
      </div>
    </div>
  );
};
