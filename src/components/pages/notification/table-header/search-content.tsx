import React, { useEffect, useState } from "react";
import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { Checkbox } from "@/components/ui/input/check-box/check-box";
import { notificationColumns as notificationColumnsConfig } from "@/helpers/data/notification";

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
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { setOrder, setSelected } from "@/store/app/columns-slice";

interface SearchContentProps {
  tableName: string;
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColumnKeys: string[];
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
}

const SortableItem: React.FC<{ id: string; children: React.ReactNode }> = ({
  id,
  children,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

const SearchContent = ({
  setSelectedColumnKeys,
  selectedColumnKeys,
  columnOrder,
  setColumnOrder,
  tableName,
}: SearchContentProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useTranslation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setOrder({ table: tableName, order: columnOrder }));
  }, [tableName, columnOrder, dispatch]);

  useEffect(() => {
    dispatch(setSelected({ table: tableName, selected: selectedColumnKeys }));
  }, [tableName, selectedColumnKeys, dispatch]);

  const toggleColumn = (accessorKey: string, isAll = false) => {
    if (isAll) {
      if (selectedColumnKeys.length === notificationColumns.length) {
        setSelectedColumnKeys([]);
      } else {
        setSelectedColumnKeys(
          notificationColumns.map((col) => col.accessorKey)
        );
      }
    } else {
      if (selectedColumnKeys.includes(accessorKey)) {
        setSelectedColumnKeys(
          selectedColumnKeys.filter((key) => key !== accessorKey)
        );
      } else {
        setSelectedColumnKeys([...selectedColumnKeys, accessorKey]);
      }
    }
  };

  const checkStatus = () => {
    const total = notificationColumns.length;
    const activeCount = selectedColumnKeys.length;

    if (activeCount === total) return "active";
    if (activeCount === 0) return "deactive";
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
  const handleRowClick = (rowData: number) => {
    console.log("rowData", rowData);
  };

  const notificationColumns = notificationColumnsConfig(handleRowClick, t);

  const orderedColumns = columnOrder
    .map((accessorKey) =>
      notificationColumns.find((col) => col.accessorKey === accessorKey)
    )
    .filter(Boolean) as typeof notificationColumns;
  const filteredColumns = orderedColumns.filter((col) =>
    col.header.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="export">
      <div className="second-element"></div>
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
                  checked={
                    checkStatus() === "active" || checkStatus() === "semi"
                  }
                  status={checkStatus()}
                />
                <span>Tümünü Seç</span>
              </div>
            </SortableItem>

            {filteredColumns.map((item) => (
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
