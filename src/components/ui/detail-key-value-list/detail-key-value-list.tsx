import React from "react";

export interface DetailItem {
  label: string;
  value: string | number | null | undefined;
  labelSlot?: React.ReactNode;
}

interface DetailKeyValueListProps {
  items: DetailItem[];
  columns?: number;
}

export const DetailKeyValueList: React.FC<DetailKeyValueListProps> = ({
  items,
  columns = 2,
}) => {
  // Split items into N column arrays
  const itemsPerColumn = Math.ceil(items.length / columns);
  const columnData = Array.from({ length: columns }, (_, i) =>
    items.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn)
  );

  return (
    <div className="detail-box__columns">
      {columnData.map((col, colIdx) => (
        <div key={colIdx} className="detail-box__column">
          {col.map((item, idx) => (
            <div key={idx} className="detail-box__row">
              <span className="detail-box__label">
                {item.label}
                {item.labelSlot && (
                  <span className="detail-box__label-slot">{item.labelSlot}</span>
                )}
              </span>
              <span className="detail-box__dots"></span>
              <span className="detail-box__value">{item.value ?? "-"}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
