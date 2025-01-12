export interface ITableProps<T> {
  title?: string;
  columns: any[];
  data: T[];
  className?: string;
  isFetching?: boolean;
  classes?: {
    headerItem?: string;
    rows?: string;
    hoverSection?: string;
    notExists?: string;
    row?: string;
    header?: string;
    rowContainer?: string;
    focusedRow?: string;
  };
  showButtons?: boolean;
  rowHeight?: number;
  masterDetailHeight?: number;
  onRowClick?: (data: T) => void;
  onFilterKeyChange?: () => void;
  scrollToId?: string;
  rowBgColor?: string;
  oddRowBgColor?: string;
  headerBgColor?: string;
  headerTextColor?: string;
  hideHeader?: boolean;
  hideFocusBg?: boolean;
  maxHeight?: number | string;
  perPage?: number;
  isLoading?: boolean;
  openmasterdetail?: boolean;
  renderLoading?: () => React.ReactNode;
  fit?: string;

  mode?: "infinite" | "paging";
  hasMore?: boolean;
  loadMore?: () => void;
  currentPage?: number;
  totalCount?: number;
  onPageChange?: (page: number) => void;

  fetchNextPage?: () => void;
  fetchPreviousPage?: () => void;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  isFetchingPreviousPage?: boolean;
  isFetchingNextPage?: boolean;
  isVisualized?: boolean;
  descriptionHeight?: number;
}
