
export type TableQueryResult<T> =
  | {
      data: { items: T[]; totalCount: number };
      totalPages: number;
      currentPage?: number;
    }
  | {
      responseList: {
        data: { items: T[]; totalCount: number };
        totalPages: number;
        currentPage?: number;
      }[];
    };
