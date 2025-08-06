import { useRef, useState } from "react";

export const useContextMenu = ({
  setSelectedRows,
  selectedRows,
}: {
  setSelectedRows: any;
  selectedRows: any;
}) => {
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const contextMenuRef = useRef<HTMLDivElement | null>(null);

  const openContextMenu = (
    e: React.MouseEvent<HTMLElement>,
    rowId?: number
  ) => {
    e.preventDefault();
    let x = e.clientX,
      y = e.clientY;
    const width = 310,
      height = 380;

    if (x + width > window.innerWidth) x = window.innerWidth - width - 10;
    if (y + height > window.innerHeight) y = window.innerHeight - height - 10;
    if (selectedRows?.length === 0 && rowId !== undefined) {
      setSelectedRows([rowId]);
    }
    setContextMenu({ x, y });
  };

  const closeContextMenu = (e: any) => {
    if (
      e.type === "click" ||
      (e.type === "focusout" &&
        contextMenuRef.current &&
        !contextMenuRef.current.contains(e.target))
    ) {
      setContextMenu(null);
    }
  };

  return {
    contextMenu,
    contextMenuRef,
    openContextMenu,
    closeContextMenu,
  };
};
