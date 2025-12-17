/**
 * @vitest-environment node
 */
import { describe, it, expect } from 'vitest';
import { ref } from 'vue';
import { useTableSort } from '../data-table/useTableSort';
import type { VpDataTableColumnConfig, DataRow } from '../data-table/VpDataTable.types';

describe('useTableSort', () => {
  const testData: DataRow[] = [
    ['Max Mustermann', 32, 48000],
    ['Anna Schmidt', 28, 52000],
    ['Peter Müller', 45, 65000],
    ['Lisa Weber', 18, 41000],
  ];

  const testConfig: VpDataTableColumnConfig[] = [
    { header: 'Name', type: 'string' },
    { header: 'Alter', type: 'number' },
    { header: 'Gehalt', type: 'number' },
  ];

  it('should return unsorted data initially', () => {
    const data = ref(testData);
    const config = ref(testConfig);
    const { sortedData, sortColumn, sortDirection } = useTableSort(data, config);

    expect(sortColumn.value).toBeNull();
    expect(sortDirection.value).toBeNull();
    expect(sortedData.value).toEqual(testData);
  });

  it('should sort ascending on first click', () => {
    const data = ref(testData);
    const config = ref(testConfig);
    const { sortedData, sortColumn, sortDirection, handleSort } = useTableSort(data, config);

    handleSort(1); // Sort by Alter

    expect(sortColumn.value).toBe(1);
    expect(sortDirection.value).toBe('asc');
    expect(sortedData.value[0]?.[1]).toBe(18); // Lisa Weber (youngest)
    expect(sortedData.value[3]?.[1]).toBe(45); // Peter Müller (oldest)
  });

  it('should sort descending on second click', () => {
    const data = ref(testData);
    const config = ref(testConfig);
    const { sortedData, sortDirection, handleSort } = useTableSort(data, config);

    handleSort(1); // First click: asc
    handleSort(1); // Second click: desc

    expect(sortDirection.value).toBe('desc');
    expect(sortedData.value[0]?.[1]).toBe(45); // Peter Müller (oldest)
    expect(sortedData.value[3]?.[1]).toBe(18); // Lisa Weber (youngest)
  });

  it('should reset sort on third click', () => {
    const data = ref(testData);
    const config = ref(testConfig);
    const { sortedData, sortColumn, sortDirection, handleSort } = useTableSort(data, config);

    handleSort(1); // asc
    handleSort(1); // desc
    handleSort(1); // reset

    expect(sortColumn.value).toBeNull();
    expect(sortDirection.value).toBeNull();
    expect(sortedData.value).toEqual(testData);
  });

  it('should sort strings alphabetically', () => {
    const data = ref(testData);
    const config = ref(testConfig);
    const { sortedData, handleSort } = useTableSort(data, config);

    handleSort(0); // Sort by Name

    expect(sortedData.value[0]?.[0]).toBe('Anna Schmidt');
    expect(sortedData.value[3]?.[0]).toBe('Peter Müller');
  });

  it('should switch column and reset to ascending', () => {
    const data = ref(testData);
    const config = ref(testConfig);
    const { sortColumn, sortDirection, handleSort } = useTableSort(data, config);

    handleSort(1); // Sort by Alter asc
    handleSort(1); // Sort by Alter desc
    handleSort(2); // Switch to Gehalt

    expect(sortColumn.value).toBe(2);
    expect(sortDirection.value).toBe('asc');
  });

  it('should use custom sortBy function', () => {
    const configWithSortBy: VpDataTableColumnConfig[] = [
      {
        header: 'Name',
        type: 'string',
        sortBy: (a, b) => {
          const aName = String(a).split(/\s+/)[1] ?? '';
          const bName = String(b).split(/\s+/)[1] ?? '';
          return aName.localeCompare(bName);
        },
      },
      { header: 'Alter', type: 'number' },
      { header: 'Gehalt', type: 'number' },
    ];

    const data = ref(testData);
    const config = ref(configWithSortBy);
    const { sortedData, handleSort } = useTableSort(data, config);

    handleSort(0); // Sort by Nachname

    // Sorted by last name: Müller, Mustermann, Schmidt, Weber
    expect(sortedData.value[0]?.[0]).toBe('Peter Müller');
    expect(sortedData.value[1]?.[0]).toBe('Max Mustermann');
    expect(sortedData.value[2]?.[0]).toBe('Anna Schmidt');
    expect(sortedData.value[3]?.[0]).toBe('Lisa Weber');
  });

  it('should handle null values in sort', () => {
    const dataWithNull: DataRow[] = [
      ['Max', 32, 48000],
      ['Anna', null, 52000],
      ['Peter', 45, 65000],
    ];

    const data = ref(dataWithNull);
    const config = ref(testConfig);
    const { sortedData, handleSort } = useTableSort(data, config);

    handleSort(1); // Sort by Alter

    // null values should be at the end
    expect(sortedData.value[0]?.[1]).toBe(32);
    expect(sortedData.value[1]?.[1]).toBe(45);
    expect(sortedData.value[2]?.[1]).toBeNull();
  });
});
