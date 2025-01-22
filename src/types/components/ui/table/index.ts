export interface ITableProps<T> {
  // todo will add type based on api
  columns: any[];
  data: T[];
  className?: string;
  isFetching?: boolean;
  headerChildren?: JSX.Element;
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
