import {
  DailyClearingGenerateRecord,
  DailyClearingDetailRecord,
  DailyClearingRateBand,
  DailyClearingRecord,
  DailyClearingSortKey,
  DailyClearingSummary,
  DailyClearingTradeRow,
  DailyClearingTradeSummary,
  FilterOption,
  FilterPreset,
  HourlyPowerSlot,
  HourlyPowerSummary
} from '../types';
import { buildFilterOptions, buildPresetFilterOptions, matchesFilter, matchesPreset } from './filterOptions';

/** 日清分默认清分周期 */
export const DEFAULT_DATE_RANGE = '10-15 ~ 10-16';

/** 日清分记录，按近期执行时间降序排列 */
export const DAILY_CLEARING_RECORDS: DailyClearingRecord[] = [
  { id: 1, userNo: '2323121212', name: '青海盐湖化工高载能总厂', type: '工业', trades: 3, clearingPower: '2,000.09', execPower: '1,980.67', rate: '99.02%', startTime: '10-16 14:00', endTime: '10-16 15:00', price: '1.23~2.12', revenue: '2,398.09' },
  { id: 2, userNo: '4323121122', name: '柴达木盆地智慧算力集群', type: '商业', trades: 4, clearingPower: '1,098.13', execPower: '1,098.13', rate: '100%', startTime: '10-16 13:30', endTime: '10-16 14:30', price: '1.98', revenue: '2,398.09' },
  { id: 3, userNo: '092298382', name: '格尔木畜牧居辛中心', type: '农业', trades: 5, clearingPower: '709.89', execPower: '489.04', rate: '68.88%', startTime: '10-16 13:00', endTime: '10-16 14:00', price: '2.98', revenue: '2,398.09' },
  { id: 4, userNo: '1209230932', name: '西宁经济开发区大数据中心', type: '科技', trades: 3, clearingPower: '590.98', execPower: '590.98', rate: '100.00%', startTime: '10-16 12:30', endTime: '10-16 13:30', price: '1.23~4.14', revenue: '2,398.09' },
  { id: 5, userNo: '2323121213', name: '青海绿能高载能车间', type: '工业', trades: 3, clearingPower: '280.12', execPower: '210.12', rate: '75.00%', startTime: '10-16 11:45', endTime: '10-16 12:45', price: '3.00~3.56', revenue: '2,398.09' },
  { id: 6, userNo: '4323121125', name: '青海云计算枢纽节点', type: '商业', trades: 2, clearingPower: '980.45', execPower: '980.45', rate: '100.00%', startTime: '10-16 11:00', endTime: '10-16 12:00', price: '1.23~2.12', revenue: '2,398.09' },
  { id: 7, userNo: '092298389', name: '共和县光伏配套农业基地', type: '农业', trades: 1, clearingPower: '2,000.09', execPower: '1,980.67', rate: '99.02%', startTime: '10-16 10:30', endTime: '10-16 11:30', price: '1.23~2.12', revenue: '2,398.09' },
  { id: 8, userNo: '1209230944', name: '青海省智能算力中心', type: '科技', trades: 2, clearingPower: '1,098.13', execPower: '1,098.13', rate: '100%', startTime: '10-16 10:00', endTime: '10-16 11:00', price: '1.98', revenue: '2,398.09' },
  { id: 9, userNo: '23231219', name: '茫崖市特种冶炼厂', type: '工业', trades: 3, clearingPower: '709.89', execPower: '489.04', rate: '68.88%', startTime: '10-16 09:15', endTime: '10-16 10:15', price: '2.98', revenue: '2,398.09' },
  { id: 10, userNo: '4323121133', name: '德令哈储能产业园', type: '商业', trades: 4, clearingPower: '590.98', execPower: '598.98', rate: '100.00%', startTime: '10-16 08:30', endTime: '10-16 09:30', price: '1.23~4.14', revenue: '2,398.09' },
];

/** 执行明细弹窗默认选中记录 */
export const DEFAULT_DETAIL_RECORD: DailyClearingDetailRecord = {
  userNo: '2323121212',
  name: '青海盐湖化工高载能总厂',
  clearingPower: '3,421.9 kW',
  execPower: '1,421.9 kW',
  rate: '75.09%',
  price: '2.00~3.12 元/kW/h'
};

/** 对账单生成弹窗默认记录 */
export const DEFAULT_GENERATE_RECORD: DailyClearingGenerateRecord = {
  userNo: '2309209392',
  name: '电信大数据中心',
  type: '商业用户',
  region: '区域1',
  account: '2399239293929329229',
  bank: '招商银行XXX分行XX支行',
  contact: '张伟鹏',
  phone: '139****8231',
  energy: '23929.98 kW/h',
  revenue: '23929.98 元',
  bonus: '3929.98 元',
  total: '27929.98 元 (贰万柒仟玖佰贰拾玖元玖角捌分)',
  period: '2026年10月'
};

/** 逐小时出清功率（1 点至 23 点） */
const HOURLY_POWER_VALUES: number[] = [0, 0, 0, 0, 45, 120, 250, 310, 390, 460, 500, 680, 550, 420, 250, 370, 310, 220, 80, 0, 0, 0, 0];

/** 逐小时出清功率柱，14 点至 15 点为负荷调控时段 */
export const HOURLY_POWER_SLOTS: HourlyPowerSlot[] = HOURLY_POWER_VALUES.map((power, i) => ({
  hour: `${i + 1}点`,
  power,
  isControl: i >= 13 && i <= 14
}));

/** 执行明细弹窗合同树：中长期月度合同编号 */
export const CONTRACT_CODES: string[] = ['YD2024080001', 'YD2024070001', 'YD2024060001'];

/** 对账单交易明细行，按近期执行日期降序排列 */
export const GENERATE_TRADE_ROWS: DailyClearingTradeRow[] = [
  { type: '中长期', code: 'ZCQ2024070001', date: '10-16', energy: '322.98', price: '2.12', fee: '623.09' },
  { type: '日前', code: 'RQ202408280001', date: '10-15', energy: '322.98', price: '2.12', fee: '623.09' },
  { type: '日内', code: 'RN202408280001', date: '10-14', energy: '322.98', price: '2.12', fee: '623.09' },
  { type: '月度', code: 'YD2024080001', date: '10-13', energy: '322.98', price: '2.12', fee: '623.09' },
  { type: '中长期', code: 'ZCQ2024070002', date: '10-12', energy: '322.98', price: '2.12', fee: '623.09' },
];

/** 日清分用户类型展示名：数据简写映射为下拉完整叫法，未知类型原样展示 */
const DAILY_CLEARING_TYPE_LABELS: Record<string, string> = {
  工业: '工业大用户',
  商业: '商业算力',
  农业: '农业负荷',
  科技: '科技大数据',
};

/** 交易品种选项：由清分记录的用户类型去重推导并带条数 */
export function getDailyClearingTypeOptions(records: DailyClearingRecord[]): FilterOption[] {
  return buildFilterOptions(
    records,
    (r) => r.type,
    '全部交易品种',
    (type) => DAILY_CLEARING_TYPE_LABELS[type] ?? type
  );
}

/** 解析执行度百分比字符串，如 "99.02%" 转为 99.02，无法解析时按 0 处理 */
export function parseDailyClearingRate(rate: string): number {
  const parsed = Number.parseFloat(rate.replace('%', ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

/** 执行度分档定义：达标、关注、偏低三档与列表徽章分档口径一致 */
export const DAILY_CLEARING_RATE_PRESETS: FilterPreset<DailyClearingRecord>[] = [
  { value: '达标', label: '达标（≥95%）', match: (r) => parseDailyClearingRate(r.rate) >= 95 },
  {
    value: '关注',
    label: '关注（80%–95%）',
    match: (r) => parseDailyClearingRate(r.rate) >= 80 && parseDailyClearingRate(r.rate) < 95,
  },
  { value: '偏低', label: '偏低（<80%）', match: (r) => parseDailyClearingRate(r.rate) < 80 },
];

/** 执行度分档选项：由清分记录按阈值分档推导并带条数 */
export function getDailyClearingRateBandOptions(records: DailyClearingRecord[]): FilterOption[] {
  return buildPresetFilterOptions(records, DAILY_CLEARING_RATE_PRESETS, '全部执行度');
}

/** 按交易品种、执行度分档与关键字筛选日清分记录，关键字可搜用户号、名称与用户类型 */
export function filterDailyClearings(
  records: DailyClearingRecord[],
  varietyFilter: string,
  searchQuery: string,
  rateBand: DailyClearingRateBand = '全部'
): DailyClearingRecord[] {
  const query = searchQuery.trim().toLowerCase();
  return records.filter((record) => {
    if (!matchesFilter(varietyFilter, record.type)) return false;
    if (!matchesPreset(rateBand, DAILY_CLEARING_RATE_PRESETS, record)) return false;
    if (
      query &&
      !record.userNo.toLowerCase().includes(query) &&
      !record.name.toLowerCase().includes(query) &&
      !record.type.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });
}

/** 日清分排序选项：默认按执行开始时间降序，其余便于定位低执行度与高收益记录 */
export const DAILY_CLEARING_SORT_OPTIONS: { value: DailyClearingSortKey; label: string }[] = [
  { value: 'startTimeDesc', label: '执行时间降序' },
  { value: 'rateAsc', label: '执行度升序' },
  { value: 'revenueDesc', label: '交易收益降序' },
  { value: 'execPowerDesc', label: '执行量降序' },
];

/** 按所选方式排序日清分记录，不改变原数组顺序 */
export function sortDailyClearings(
  records: DailyClearingRecord[],
  sortKey: DailyClearingSortKey
): DailyClearingRecord[] {
  const sorted = [...records];
  switch (sortKey) {
    case 'rateAsc':
      return sorted.sort((a, b) => parseDailyClearingRate(a.rate) - parseDailyClearingRate(b.rate));
    case 'revenueDesc':
      return sorted.sort((a, b) => parseDailyAmount(b.revenue) - parseDailyAmount(a.revenue));
    case 'execPowerDesc':
      return sorted.sort((a, b) => parseDailyAmount(b.execPower) - parseDailyAmount(a.execPower));
    default:
      return sorted.sort((a, b) => b.startTime.localeCompare(a.startTime));
  }
}

function parseDailyAmount(value: string): number {
  const parsed = Number.parseFloat(value.replace(/,/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatDailyAmount(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 筛选合计：条数、交易次数、出清/执行量、收益、整体执行度与分档分布随筛选实时汇总 */
export function summarizeDailyClearings(records: DailyClearingRecord[]): DailyClearingSummary {
  const sums = records.reduce(
    (acc, record) => ({
      trades: acc.trades + record.trades,
      clearing: acc.clearing + parseDailyAmount(record.clearingPower),
      exec: acc.exec + parseDailyAmount(record.execPower),
      revenue: acc.revenue + parseDailyAmount(record.revenue),
    }),
    { trades: 0, clearing: 0, exec: 0, revenue: 0 }
  );
  const bandCount = (band: DailyClearingRateBand) =>
    records.filter((record) => matchesPreset(band, DAILY_CLEARING_RATE_PRESETS, record)).length;
  return {
    count: records.length,
    trades: sums.trades,
    clearingPower: formatDailyAmount(sums.clearing),
    execPower: formatDailyAmount(sums.exec),
    revenue: formatDailyAmount(sums.revenue),
    overallRate: sums.clearing > 0 ? `${((sums.exec / sums.clearing) * 100).toFixed(2)}%` : '—',
    excellentCount: bandCount('达标'),
    watchCount: bandCount('关注'),
    lowCount: bandCount('偏低'),
    typeCount: new Set(records.map((record) => record.type)).size,
    latestStartTime: records.length
      ? records.reduce((latest, record) => (record.startTime > latest ? record.startTime : latest), records[0].startTime)
      : null,
  };
}

/** 对账单交易明细合计：执行电量与费用由明细行汇总 */
export function summarizeDailyClearingTradeRows(rows: DailyClearingTradeRow[]): DailyClearingTradeSummary {
  return {
    count: rows.length,
    energy: formatDailyAmount(rows.reduce((sum, row) => sum + parseDailyAmount(row.energy), 0)),
    fee: formatDailyAmount(rows.reduce((sum, row) => sum + parseDailyAmount(row.fee), 0)),
  };
}

/** 逐小时出清功率汇总：峰值、峰值时段、调控时段功率与有出力时段数由柱数据推导 */
export function summarizeHourlyPower(slots: HourlyPowerSlot[]): HourlyPowerSummary {
  const peak = slots.reduce(
    (best, slot) => (slot.power > best.power ? slot : best),
    slots[0] ?? { hour: '—', power: 0, isControl: false }
  );
  return {
    peakPower: peak.power,
    peakHour: peak.hour,
    controlPower: slots.filter((slot) => slot.isControl).reduce((sum, slot) => sum + slot.power, 0),
    activeHours: slots.filter((slot) => slot.power > 0).length,
  };
}
