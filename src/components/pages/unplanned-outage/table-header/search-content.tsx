import React, { useEffect, useState } from "react";
import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { Checkbox } from "@/components/ui/input/check-box/check-box";
import {
  DndContext,
  closestCenter,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { outageColumns as outageColumnsConfig } from "@/helpers/data/outage-table-column";
import { useTranslation } from "react-i18next";

import { useDispatch } from "react-redux";
import { setOrder, setSelected } from "@/store/app/columns-slice";

interface SearchContentProps {
  tableName: string; // e.g. "outage"
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColumnKeys: string[];
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
}

const SortableItem: React.FC<{ id: string; children: React.ReactNode }> = ({
  id,
  children,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const handleRowClick = (rowData: number) => {};

const SearchContent = ({
  tableName,
  columnOrder,
  setColumnOrder,
  selectedColumnKeys,
  setSelectedColumnKeys,
}: SearchContentProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [searchQuery, setSearchQuery] = useState("");

  // Mirror every local change into Redux:
  useEffect(() => {
    dispatch(setOrder({ table: tableName, order: columnOrder }));
  }, [tableName, columnOrder, dispatch]);

  useEffect(() => {
    dispatch(setSelected({ table: tableName, selected: selectedColumnKeys }));
  }, [tableName, selectedColumnKeys, dispatch]);

  const outageColumns: any = outageColumnsConfig(handleRowClick, t);

  const toggleColumn = (accessorKey: string, isAll = false) => {
    if (isAll) {
      setSelectedColumnKeys(
        selectedColumnKeys.length === outageColumns.length
          ? []
          : outageColumns.map((c: any) => c.accessorKey)
      );
    } else {
      setSelectedColumnKeys((prev) =>
        prev.includes(accessorKey)
          ? prev.filter((k) => k !== accessorKey)
          : [...prev, accessorKey]
      );
    }
  };

  const checkStatus = () => {
    const total = outageColumns.length;
    const active = selectedColumnKeys.length;
    if (active === total) return "active";
    if (active === 0) return "deactive";
    return "semi";
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setColumnOrder((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const orderedColumns = columnOrder
    .map((key) => outageColumns.find((c: any) => c.accessorKey === key))
    .filter(Boolean) as typeof outageColumns;
  const filtered = orderedColumns.filter((c: any) =>
    c.header.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="export">
      <div className="second-element" />
      <Input
        leftIcon={<SearchSvg />}
        placeholder="Arama"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={columnOrder}
          strategy={verticalListSortingStrategy}
        >
          <div className="export__list">
            <SortableItem id="all-select">
              <div className="export__list-item">
                <Checkbox
                  onChange={() => toggleColumn("all", true)}
                  checked={checkStatus() !== "deactive"}
                  status={checkStatus()}
                />
                <span>Tümünü Seç</span>
              </div>
            </SortableItem>
            {filtered.map((item: any) => (
              <SortableItem key={item.accessorKey} id={item.accessorKey}>
                <div className="export__list-item">
                  <DotsGridSvg />
                  <Checkbox
                    onChange={() => toggleColumn(item.accessorKey)}
                    checked={selectedColumnKeys.includes(item.accessorKey)}
                  />
                  <span>{item.header}</span>
                </div>
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default SearchContent;
