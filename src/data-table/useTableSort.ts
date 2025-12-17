import { ref, computed, type Ref } from 'vue';
import type { VpDataTableColumnConfig, DataRow, SortDirection } from './VpDataTable.types';

export function useTableSort(
  data: Ref<DataRow[]>,
  columnConfig: Ref<VpDataTableColumnConfig[] | undefined>
) {
  const sortColumn = ref<number | null>(null);
  const sortDirection = ref<SortDirection>(null);

  function handleSort(columnIndex: number) {
    if (sortColumn.value === columnIndex) {
      // Cycle: asc -> desc -> null
      if (sortDirection.value === 'asc') {
        sortDirection.value = 'desc';
      } else if (sortDirection.value === 'desc') {
        sortDirection.value = null;
        sortColumn.value = null;
      }
    } else {
      sortColumn.value = columnIndex;
      sortDirection.value = 'asc';
    }
  }

  const sortedData = computed(() => {
    if (sortColumn.value === null || sortDirection.value === null) {
      return data.value;
    }

    const colIndex = sortColumn.value;
    const config = columnConfig.value?.[colIndex];
    const direction = sortDirection.value === 'asc' ? 1 : -1;

    return [...data.value].sort((a, b) => {
      const aVal = a[colIndex];
      const bVal = b[colIndex];

      // Custom sort function from config
      if (config?.sortBy) {
        return config.sortBy(aVal, bVal) * direction;
      }

      // Default sort by type
      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * direction;
      }

      return String(aVal).localeCompare(String(bVal)) * direction;
    });
  });

  return {
    sortColumn,
    sortDirection,
    sortedData,
    handleSort,
  };
}
