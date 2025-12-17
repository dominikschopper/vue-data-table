/**
 * @vitest-environment node
 */
import { describe, it, expect } from 'vitest';
import { ref } from 'vue';
import {
  useTableHeaders,
  getCellLabel,
  getCellColspan,
  getCellRowspan,
  getCellClass,
  getCellSortIndex,
} from '../data-table/useTableHeaders';
import type { Headers, HeaderCellConfig } from '../data-table/VpDataTable.types';

describe('useTableHeaders', () => {
  describe('normalizedHeaders', () => {
    it('should return empty array for undefined headers', () => {
      const headers = ref<Headers | undefined>(undefined);
      const { normalizedHeaders } = useTableHeaders(headers);

      expect(normalizedHeaders.value).toEqual([]);
    });

    it('should return empty array for empty headers', () => {
      const headers = ref<Headers>([]);
      const { normalizedHeaders } = useTableHeaders(headers);

      expect(normalizedHeaders.value).toEqual([]);
    });

    it('should wrap single row headers in array', () => {
      const headers = ref<Headers>(['Name', 'Alter', 'Gehalt']);
      const { normalizedHeaders } = useTableHeaders(headers);

      expect(normalizedHeaders.value).toEqual([['Name', 'Alter', 'Gehalt']]);
    });

    it('should keep multi-row headers as is', () => {
      const headers = ref<Headers>([
        [{ label: 'Group', colspan: 2 }],
        ['Col1', 'Col2'],
      ]);
      const { normalizedHeaders } = useTableHeaders(headers);

      expect(normalizedHeaders.value).toHaveLength(2);
      expect(normalizedHeaders.value[0]).toEqual([{ label: 'Group', colspan: 2 }]);
      expect(normalizedHeaders.value[1]).toEqual(['Col1', 'Col2']);
    });
  });

  describe('lastHeaderRow', () => {
    it('should return empty array when no headers', () => {
      const headers = ref<Headers | undefined>(undefined);
      const { lastHeaderRow } = useTableHeaders(headers);

      expect(lastHeaderRow.value).toEqual([]);
    });

    it('should return last row for single row headers', () => {
      const headers = ref<Headers>(['A', 'B', 'C']);
      const { lastHeaderRow } = useTableHeaders(headers);

      expect(lastHeaderRow.value).toEqual(['A', 'B', 'C']);
    });

    it('should return last row for multi-row headers', () => {
      const headers = ref<Headers>([
        ['Group1', 'Group2'],
        ['A', 'B', 'C', 'D'],
      ]);
      const { lastHeaderRow } = useTableHeaders(headers);

      expect(lastHeaderRow.value).toEqual(['A', 'B', 'C', 'D']);
    });
  });

  describe('isLastHeaderRow', () => {
    it('should return true for last row index', () => {
      const headers = ref<Headers>([
        ['Group'],
        ['A', 'B'],
      ]);
      const { isLastHeaderRow } = useTableHeaders(headers);

      expect(isLastHeaderRow(0)).toBe(false);
      expect(isLastHeaderRow(1)).toBe(true);
    });

    it('should return true for index 0 when single row', () => {
      const headers = ref<Headers>(['A', 'B']);
      const { isLastHeaderRow } = useTableHeaders(headers);

      expect(isLastHeaderRow(0)).toBe(true);
    });
  });

  describe('isRowHeader', () => {
    it('should return false for string headers', () => {
      const headers = ref<Headers>(['Name', 'Value']);
      const { isRowHeader } = useTableHeaders(headers);

      expect(isRowHeader(0)).toBe(false);
      expect(isRowHeader(1)).toBe(false);
    });

    it('should return true when rowHeader is set', () => {
      const headers = ref<Headers>([
        { label: 'Region', rowHeader: true },
        'Value',
      ]);
      const { isRowHeader } = useTableHeaders(headers);

      expect(isRowHeader(0)).toBe(true);
      expect(isRowHeader(1)).toBe(false);
    });

    it('should return false for out of bounds index', () => {
      const headers = ref<Headers>(['A', 'B']);
      const { isRowHeader } = useTableHeaders(headers);

      expect(isRowHeader(99)).toBe(false);
    });
  });
});

describe('getCellLabel', () => {
  it('should return string as is', () => {
    expect(getCellLabel('Test')).toBe('Test');
  });

  it('should extract label from config object', () => {
    const cell: HeaderCellConfig = { label: 'Header', colspan: 2 };
    expect(getCellLabel(cell)).toBe('Header');
  });
});

describe('getCellColspan', () => {
  it('should return undefined for string cell', () => {
    expect(getCellColspan('Test')).toBeUndefined();
  });

  it('should return colspan from config', () => {
    const cell: HeaderCellConfig = { label: 'Test', colspan: 3 };
    expect(getCellColspan(cell)).toBe(3);
  });

  it('should return undefined when colspan not set', () => {
    const cell: HeaderCellConfig = { label: 'Test' };
    expect(getCellColspan(cell)).toBeUndefined();
  });
});

describe('getCellRowspan', () => {
  it('should return undefined for string cell', () => {
    expect(getCellRowspan('Test')).toBeUndefined();
  });

  it('should return rowspan from config', () => {
    const cell: HeaderCellConfig = { label: 'Test', rowspan: 2 };
    expect(getCellRowspan(cell)).toBe(2);
  });
});

describe('getCellClass', () => {
  it('should return undefined for string cell', () => {
    expect(getCellClass('Test')).toBeUndefined();
  });

  it('should return class from config', () => {
    const cell: HeaderCellConfig = { label: 'Test', class: 'highlight' };
    expect(getCellClass(cell)).toBe('highlight');
  });
});

describe('getCellSortIndex', () => {
  it('should return fallback for string cell', () => {
    expect(getCellSortIndex('Test', 5)).toBe(5);
  });

  it('should return sortIndex from config', () => {
    const cell: HeaderCellConfig = { label: 'Test', sortIndex: 3 };
    expect(getCellSortIndex(cell, 0)).toBe(3);
  });

  it('should return fallback when sortIndex not set', () => {
    const cell: HeaderCellConfig = { label: 'Test' };
    expect(getCellSortIndex(cell, 7)).toBe(7);
  });
});
