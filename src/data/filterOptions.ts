import type { FilterOption, FilterPreset } from '../types';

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

/**
 * 由预设分档推导筛选选项：首项为“全部”，其余按分档定义顺序排列并带命中条数，
 * 适用于执行度、健康度等阈值分档而非字段去重的筛选。
 */
export function buildPresetFilterOptions<T>(
  records: T[],
  presets: FilterPreset<T>[],
  allLabel: string
): FilterOption[] {
  return [
    { value: ALL_FILTER_VALUE, label: allLabel, count: records.length },
    ...presets.map((preset) => ({
      value: preset.value,
      label: preset.label,
      count: records.filter(preset.match).length,
    })),
  ];
}

/** 记录是否命中预设分档：“全部”视为不限，未知分档视为不命中 */
export function matchesPreset<T>(filterValue: string, presets: FilterPreset<T>[], record: T): boolean {
  if (filterValue === ALL_FILTER_VALUE) return true;
  const preset = presets.find((item) => item.value === filterValue);
  return preset ? preset.match(record) : false;
}
