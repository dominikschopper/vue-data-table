<template>
    <table class="vp-data-table">
      <caption v-if="props.title">{{ props.title }}</caption>
      <thead v-if="props.headers">
        <tr v-for="(row, rowIndex) in normalizedHeaders" :key="rowIndex">
          <VpDataTableHeaderCell
            v-for="(cell, colIndex) in row"
            :key="colIndex"
            :label="getCellLabel(cell)"
            :colspan="getCellColspan(cell)"
            :rowspan="getCellRowspan(cell)"
            :class="getCellClass(cell)"
            :sortable="isLastHeaderRow(rowIndex) && props.sortable"
            :sort-direction="isLastHeaderRow(rowIndex) && sortColumn === getCellSortIndex(cell, colIndex) ? sortDirection : null"
            @sort="isLastHeaderRow(rowIndex) && handleSort(getCellSortIndex(cell, colIndex))"
          />
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in displayData" :key="rowIndex">
          <template v-for="(cell, colIndex) in row" :key="colIndex">
            <th v-if="isRowHeader(colIndex)" scope="row">
              {{ formatCell(cell, colIndex) }}
            </th>
            <td v-else>
              {{ formatCell(cell, colIndex) }}
            </td>
          </template>
        </tr>
      </tbody>
    </table>
</template>

<script lang="ts" setup>
  import { computed, toRef } from 'vue';
  import './VpDataTable.css';
  import type { VpDataTableProps } from './VpDataTable.types';
  import VpDataTableHeaderCell from './VpDataTableHeaderCell.vue';
  import { useTableSort } from './useTableSort';
  import {
    useTableHeaders,
    getCellLabel,
    getCellColspan,
    getCellRowspan,
    getCellClass,
    getCellSortIndex,
  } from './useTableHeaders';

  const props = withDefaults(
    defineProps<VpDataTableProps>(),
    {
      title: '',
      filtered: false,
      sortable: false,
    }
  );

  const { sortColumn, sortDirection, sortedData, handleSort } = useTableSort(
    toRef(props, 'data'),
    toRef(props, 'columnConfig')
  );

  const { normalizedHeaders, isLastHeaderRow, isRowHeader } = useTableHeaders(
    toRef(props, 'headers')
  );

  const displayData = computed(() => {
    return props.sortable ? sortedData.value : props.data;
  });

  function formatCell(value: string | number | undefined | null, colIndex: number): string {
    const config = props.columnConfig?.[colIndex];
    if (config?.format) {
      return config.format(value);
    }
    return value?.toString() ?? '';
  }
</script>
