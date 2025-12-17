import { computed, type Ref } from 'vue';
import type { Headers, HeaderCell, HeaderRow, HeaderCellConfig } from './VpDataTable.types';

export function useTableHeaders(headers: Ref<Headers | undefined>) {
  const normalizedHeaders = computed<HeaderRow[]>(() => {
    if (!headers.value) return [];
    if (headers.value.length === 0) return [];
    // If first element is an array, it's multi-row
    if (Array.isArray(headers.value[0])) {
      return headers.value as HeaderRow[];
    }
    // Single row
    return [headers.value as HeaderRow];
  });

  const lastHeaderRow = computed(() => {
    return normalizedHeaders.value.length > 0
      ? normalizedHeaders.value[normalizedHeaders.value.length - 1]
      : [];
  });

  function isLastHeaderRow(rowIndex: number): boolean {
    return rowIndex === normalizedHeaders.value.length - 1;
  }

  function isRowHeader(colIndex: number): boolean {
    const cell = lastHeaderRow.value?.[colIndex];
    if (!cell || typeof cell === 'string') return false;
    return (cell as HeaderCellConfig).rowHeader === true;
  }

  return {
    normalizedHeaders,
    lastHeaderRow,
    isLastHeaderRow,
    isRowHeader,
  };
}

// Pure helper functions for extracting cell properties
export function getCellLabel(cell: HeaderCell): string {
  return typeof cell === 'string' ? cell : cell.label;
}

export function getCellColspan(cell: HeaderCell): number | undefined {
  return typeof cell === 'string' ? undefined : cell.colspan;
}

export function getCellRowspan(cell: HeaderCell): number | undefined {
  return typeof cell === 'string' ? undefined : cell.rowspan;
}

export function getCellClass(cell: HeaderCell): string | undefined {
  return typeof cell === 'string' ? undefined : cell.class;
}

export function getCellSortIndex(cell: HeaderCell, fallbackIndex: number): number {
  if (typeof cell === 'string') return fallbackIndex;
  return cell.sortIndex ?? fallbackIndex;
}
