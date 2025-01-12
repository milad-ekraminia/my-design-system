import React, { useCallback, useRef, useState } from "react";
import {
  ColumnDef,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ITableProps } from "@/types/components/ui/table";
import TableHeader from "./table-head/tableHead";
import TableRow from "./table-row/TableRow";
import "./table.scss";
import { Button } from "../button/Button";
import { ListSvg } from "@/assets/icons/list-svg";
import { DownloadSvg } from "@/assets/icons/download-svg";
import { SettingSvg } from "@/assets/icons/setting-svg";
import { DropdownWrapper } from "../dropdown-wrapper/DropDownWrapper";
import { Input } from "../input/Input";
import { SearchSvg } from "@/assets/icons/search-icon";
import { Checkbox } from "../check-box/Checkbox";
import { ChevronDownIcon } from "@/assets/icons/chevron-down";
import { NoPowerSvg } from "@/assets/icons/no-power-svg";
import { CursurSwipeRightSvg } from "@/assets/icons/cursur-swipe-right-svg";
import { EarthLocationSvg } from "@/assets/icons/earth-location-svg";
import { DocumentSvg } from "@/assets/icons/document-svg";
import { FolderCloseSvg } from "@/assets/icons/folder-close";
import { MinusCalenderSvg } from "@/assets/icons/minus-calender-svg";
import { AddCalenderSvg } from "@/assets/icons/add-calender-svg";
import Pagination from "../pagination/Pagination";

const Table = <T,>({
  title,
  isLoading,
  data,
  columns,
  renderLoading,
  maxHeight,
  showButtons = true,
}: ITableProps<T>) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  const table = useReactTable<T>({
    data: data,
    columns: columns as ColumnDef<T>[],
    getCoreRowModel: getCoreRowModel(),
  });
  const { rows } = table.getRowModel();
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => 33, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });
  const renderNotExist = useCallback(
    () => (
      <div className="text-center no-data">
        <p>موردی یافت نشد</p>
      </div>
    ),
    []
  );
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  // todo if the dropdown is same in whole project move to component
  const searchContent = (
    <div className="disa-aktar">
      <div className="second-element"></div>
      <Input leftIcon={<SearchSvg />} placeholder="Arama" />
      <div className="disa-aktar__list">
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
        <div className="disa-aktar__list-item">
          <Checkbox checked={false} onChange={() => {}} />
          <span>Tümünü Seç</span>
        </div>
      </div>
    </div>
  );
  const operationns = (
    <div className="menu-container">
      <button className="menu-item" onClick={toggleDropdown}>
        <div className={`menu-item-text ${isDropdownOpen ? "active" : ""}`}>
          <div className="menu-item-text-title">
            <NoPowerSvg />
            <span>Kesintiye Ata</span>
          </div>
          <span className={`icon ${isDropdownOpen ? "open" : ""}`}>
            <ChevronDownIcon />
          </span>
        </div>
        {isDropdownOpen && (
          <div className="dropdown">
            <div className="dropdown-item">
              <MinusCalenderSvg />
              <span>Plansız Kesinti Oluştur</span>
            </div>
            <div className="dropdown-item disabled">
              <AddCalenderSvg />
              <span>Planlı Kesinti Oluştur</span>
            </div>
          </div>
        )}
      </button>
      <div className="menu-item">
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <CursurSwipeRightSvg />
            <span>Kesintiye Ata</span>
          </div>
        </div>
      </div>
      <div className="menu-item">
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <CursurSwipeRightSvg />
            <span>Kesintiden Ayır</span>
          </div>
        </div>
      </div>
      <div className="menu-item">
        <div className="menu-item-text">
          <div className="menu-item-text-title">
            <EarthLocationSvg />
            <span>Bildirimi Haritada Göster</span>
          </div>
        </div>
      </div>
      <div className="menu-item">
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <DocumentSvg />
            <span>Bildirimi Detayına Git</span>
          </div>
        </div>
      </div>
      <div className="menu-item">
        <div className="menu-item-text">
          {" "}
          <div className="menu-item-text-title">
            <FolderCloseSvg />
            <span> Bildirimi İptal Et</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="table-wrapper">
      <div className="table-wrapper__header">
        <span className="table-wrapper__header-title">{title}</span>
        {showButtons && (
          <div className="table-wrapper__header-actions">
            <DropdownWrapper
              title={
                <div className="operation-title">
                  <span className="">Operasyonlar</span>
                  <div className="operation-title-amount">6 Bildirim</div>
                </div>
              }
              toggleBtn={
                <Button
                  onClick={() => {}}
                  variant="secondary"
                  leftIcon={<ListSvg />}
                >
                  <span className="">Operasyonlar</span>
                </Button>
              }
              closeButton={true}
              leftOffset="-100px"
            >
              {operationns}
            </DropdownWrapper>
            <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
              <span className="">Dışa Aktar</span>
            </Button>
            <DropdownWrapper
              title="Listelenecek Sütunlar"
              toggleBtn={
                <Button leftIcon={<SettingSvg />} variant="secondary" />
              }
              closeButton={true}
              leftOffset="-250px"
              bottomButtons={
                <div>
                  <Button variant="primary">Filtre</Button>
                  <Button variant="secondary">Sil</Button>
                </div>
              }
            >
              {searchContent}
            </DropdownWrapper>
          </div>
        )}
      </div>
      <div
        ref={tableContainerRef}
        className={`table-container`}
        style={{ height: rows.length * 40 }}
        onMouseLeave={() => {}}
        onMouseDown={() => {}}
      >
        <table className="table-x">
          <TableHeader headerGroups={table.getHeaderGroups()} />
          <tbody
            className="table-body"
            style={{
              maxHeight: maxHeight,
              height: `${rowVirtualizer.getTotalSize()}px`,
            }}
          >
            {isLoading && (
              <tr>
                <td colSpan={columns.length} className="loading-row">
                  {renderLoading?.()}
                </td>
              </tr>
            )}
            {(data?.length || 0) > 0 || (!isLoading && renderNotExist())}

            {rowVirtualizer.getVirtualItems().length > 0 &&
              data?.length > 0 &&
              rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = rows[virtualRow.index];

                return (
                  <React.Fragment key={row.id}>
                    <TableRow
                      key={virtualRow.index}
                      rowIndex={virtualRow.index}
                      data-testid={`row-${virtualRow.index}`}
                      onClick={() => {}}
                      columns={columns}
                      rowVirtualizer={rowVirtualizer}
                      virtualRow={virtualRow}
                      row={row}
                    />
                  </React.Fragment>
                );
              })}
          </tbody>
        </table>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        hasCount={true}
      />
    </div>
  );
};

export default Table;
