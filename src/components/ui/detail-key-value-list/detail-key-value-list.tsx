import React from "react";

export interface DetailItem {
  label: string;
  value: string | number | null | undefined;
  labelSlot?: React.ReactNode; // optional icon (like DetailHoverTable)
}

interface DetailKeyValueListProps {
  items: DetailItem[];
  className?: string;
}

export const DetailKeyValueList: React.FC<DetailKeyValueListProps> = ({
  items,
  className,
}) => {
  return (
    <div className={`detail-kv ${className ?? ""}`}>
      {items.map((item, idx) => (
        <div key={idx} className="detail-kv__row">
          <div className="detail-kv__label">
            <span>{item.label}</span>
            {item.labelSlot && (
              <span className="detail-kv__label-slot">{item.labelSlot}</span>
            )}
          </div>

          <div className="detail-kv__dots" />

          <div className="detail-kv__value">{item.value ?? "-"}</div>
        </div>
      ))}
    </div>
  );
};
