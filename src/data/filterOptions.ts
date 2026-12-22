import type { FilterOption } from '../types';

/** 筛选下拉的“全部”取值约定 */
export const ALL_FILTER_VALUE = '全部';

/**
 * 由记录数据去重推导筛选选项：首项为“全部”，其余按数据中首次出现顺序排列，
 * 每项带命中条数，数据变化（推送、结算等状态变更）时选项与计数自动跟随。
 */
export function buildFilterOptions<T>(
  records: T[],
  getValue: (record: T) => string,
  allLabel: string,
  labelFor?: (value: string) => string
): FilterOption[] {
  const counts = new Map<string, number>();
  records.forEach((record) => {
    const value = getValue(record);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  });
  return [
    { value: ALL_FILTER_VALUE, label: allLabel, count: records.length },
    ...Array.from(counts.entries()).map(([value, count]) => ({
      value,
      label: labelFor ? labelFor(value) : value,
      count,
    })),
  ];
}

/** 筛选值是否命中记录字段：“全部”视为不限 */
export function matchesFilter(filterValue: string, recordValue: string): boolean {
  return filterValue === ALL_FILTER_VALUE || filterValue === recordValue;
}
