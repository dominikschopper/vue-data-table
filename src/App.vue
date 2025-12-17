<script setup lang="ts">
import VpDataTable from './data-table/VpDataTable.vue';
import type { VpDataTableColumnConfig, Headers } from './data-table/VpDataTable.types';
import { CellValue } from './data-table/VpDataTable.types';

// Simple table - no headers
const simpleData = [
  ['Apfel', 5, 1.99],
  ['Banane', 12, 0.49],
  ['Orange', 8, 2.50],
];

// Employee table - simple headers (array of strings)
const employeeData = [
  ['Max Mustermann', 12, 48000],
  ['Anna Schmidt', 28, 52000],
  ['Peter Müller', 45, 65000],
  ['Lisa Weber', 128, 41000],
];

const employeeHeaders: Headers = ['Name', 'Alter', 'Gehalt'];

const employeeColumnConfig: VpDataTableColumnConfig[] = [
  {
    type: 'string',
    sortBy: (a, b) => {
      const aName = String(a).split(/\s+/)[1] ?? '';
      const bName = String(b).split(/\s+/)[1] ?? '';
      return aName.localeCompare(bName);
    }
  },
  {
    type: 'number',
    format: (n) => n != null ? `${n} Jahre` : '-'
  },
  {
    type: 'number',
    format: (n) => n != null ? `${Number(n).toLocaleString('de-DE')} €` : '-'
  },
];

// Revenue table - multi-level headers with colspan
const revenueData = [
  ['Bayern', 25305, 11102, 29999, 9345, 33123, 0.5],
  ['NRW', 21105, 10102, 27777, 9141, 31000, 0.45],
  ['Hessen', 18500, 8200, 22000, 7800, 28000, 0.55],
];

const revenueHeaders: Headers = [
  // First row - group headers
  [
    { label: '', rowspan: 2, rowHeader: true },
    { label: 'Umsatz 2024', colspan: 2 },
    { label: 'Umsatz 2025', colspan: 2 },
    { label: 'Prognose 2026', colspan: 2 },
  ],
  // Second row - column headers (with sortIndex for correct data column mapping)
  [
    { label: 'Positiv', sortIndex: 1 },
    { label: 'Negativ', sortIndex: 2 },
    { label: 'Positiv', sortIndex: 3 },
    { label: 'Negativ', sortIndex: 4 },
    { label: 'Umsatz', sortIndex: 5 },
    { label: 'Wahrsch.', sortIndex: 6 },
  ]
];

const currencyFormat = (n: unknown) => n != null ? `${Number(n).toLocaleString('de-DE')} €` : '-';
const percentFormat = (n: unknown) => n != null ? `${(Number(n) * 100).toFixed(0)}%` : '-';

const revenueColumnConfig: VpDataTableColumnConfig[] = [
  { type: 'string' },  // Region (row header)
  {
    type: 'number',
    format: currencyFormat,
    sortBy: (a, b) => (a as number) - (b as number)
  },
  {
    type: 'number',
    format: currencyFormat,
    sortBy: (a, b) => (a as number) - (b as number)
  },
  {
    type: 'number',
    format: currencyFormat,
    sortBy: (a, b) => (a as number) - (b as number)
  },
  {
    type: 'number',
    format: currencyFormat,
    sortBy: (a, b) => (a as number) - (b as number)
  },
  {
    type: 'number',
    format: currencyFormat,
    sortBy: (a, b) => (a as number) - (b as number)
  },
  {
    type: 'number',
    format: percentFormat
  },
];
</script>

<template>
  <VpDataTable
    title="Simple No Headers"
    :data="simpleData"
  />

  <VpDataTable
    title="Mitarbeiterliste"
    :data="employeeData"
    :headers="employeeHeaders"
    :column-config="employeeColumnConfig"
  />

  <VpDataTable
    title="Mitarbeiterliste (sortierbar)"
    :data="employeeData"
    :headers="employeeHeaders"
    :column-config="employeeColumnConfig"
    sortable
  />

  <VpDataTable
    title="Umsatzübersicht nach Bundesland (sortierbar)"
    :data="revenueData"
    :headers="revenueHeaders"
    :column-config="revenueColumnConfig"
    sortable
  />
</template>

<style scoped></style>
