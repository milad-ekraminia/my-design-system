import React from "react";
import { DotsGridSvg } from "@/assets/icons/dots-grid-svg";
import { SearchSvg } from "@/assets/icons/search-svg";
import { Input } from "@/components/ui/input/Input";
import { Checkbox } from "@/components/ui/input/check-box/check-box";
import { notificationColumns as notificationColumnsConfig } from "@/helpers/data/notification";

// dnd-kit imports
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

interface SearchContentProps {
  setSelectedColumnKeys: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColumnKeys: string[];
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
}

// Create a sortable item component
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
}: SearchContentProps) => {
  // Track order of columns by their accessorKey.

  // Toggle selection of a column (or all columns)
  const toggleColumn = (accessorKey: string, isAll = false) => {
    if (isAll) {
      if (selectedColumnKeys.length === notificationColumns.length) {
        // Deselect all columns
        setSelectedColumnKeys([]);
      } else {
        // Select all columns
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

  // Determine overall status for the "Select All" checkbox
  const checkStatus = () => {
    const total = notificationColumns.length;
    const activeCount = selectedColumnKeys.length;

    if (activeCount === total) return "active";
    if (activeCount === 0) return "deactive";
    return "semi";
  };

  // Set up dnd-kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // When drag ends, update columnOrder using arrayMove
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
  const notificationColumns = notificationColumnsConfig(handleRowClick);
  // Order the columns based on columnOrder
  const orderedColumns = columnOrder
    .map((accessorKey) =>
      notificationColumns.find((col) => col.accessorKey === accessorKey)
    )
    .filter(Boolean) as typeof notificationColumns;

  return (
    <div className="export">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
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
            {/* "Select All" Checkbox as a sortable item */}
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
            {/* Individual column checkboxes */}
            {orderedColumns.map((item) => (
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
