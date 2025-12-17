export type CellValue = string | number | undefined | null;
export type DataRow = Array<CellValue>;
export type SortDirection = 'asc' | 'desc' | null;

// Header Types
export interface HeaderCellConfig {
  label: string;
  colspan?: number;
  rowspan?: number;
  class?: string;
  rowHeader?: boolean;  // renders <th scope="row"> for row headers
  sortIndex?: number;   // data column index for sorting (required for multi-level headers)
}

export type HeaderCell = string | HeaderCellConfig;
export type HeaderRow = Array<HeaderCell>;
export type Headers = HeaderRow | Array<HeaderRow>;

export interface VpDataTableProps {
  data: Array<DataRow>;
  headers?: Headers;
  columnConfig?: Array<VpDataTableColumnConfig>;
  filtered?: boolean;
  sortable?: boolean;
  title?: string;
}

export interface VpDataTableColumnConfig {
  type?: VpDataTableType;
  sortBy?: (a: CellValue, b: CellValue) => number;
  filterBy?: (n: unknown) => boolean;
  format?: (n: unknown) => string;
}

const VpDataTableTypesEnum = {
  string: 'string',
  number: 'number',
  dateString: 'string',
  date: 'date'
} as const;

export type VpDataTableType = keyof typeof VpDataTableTypesEnum;
