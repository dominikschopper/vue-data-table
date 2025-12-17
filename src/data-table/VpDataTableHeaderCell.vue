<template>
  <th
    :class="['vp-data-table__header-cell', { 'vp-data-table__header-cell--sortable': sortable }]"
    :colspan="colspan"
    :rowspan="rowspan"
    @click="sortable && $emit('sort')"
  >
    <span class="vp-data-table__header-label">{{ label }}</span>
    <span v-if="sortable" class="vp-data-table__sort-indicators">
      <span :class="['vp-data-table__sort-arrow', { 'vp-data-table__sort-arrow--active': sortDirection === 'asc' }]">&#9650;</span>
      <span :class="['vp-data-table__sort-arrow', { 'vp-data-table__sort-arrow--active': sortDirection === 'desc' }]">&#9660;</span>
    </span>
  </th>
</template>

<script lang="ts" setup>
import type { SortDirection } from './VpDataTable.types';

interface Props {
  label: string;
  colspan?: number;
  rowspan?: number;
  sortable?: boolean;
  sortDirection?: SortDirection;
}

withDefaults(defineProps<Props>(), {
  sortable: false,
  sortDirection: null,
});

defineEmits<{
  sort: [];
}>();
</script>
