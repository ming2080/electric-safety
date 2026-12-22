import {
  FilterOption,
  MonthlySettlementBillItem,
  MonthlySettlementOverviewCard,
  MonthlySettlementRecord,
  MonthlySettlementSummary,
  MonthlySettlementTradeRow
} from '../types';
import { buildFilterOptions, matchesFilter } from './filterOptions';

/** 月度结算默认结算月份 */
export const DEFAULT_SETTLEMENT_MONTH = '6月';

/** 月度结算可选结算月份 */
export const SETTLEMENT_MONTH_OPTIONS: string[] = ['6月', '7月', '8月', '9月', '10月'];

/** 月度结算页账单结算概况卡片 */
export const MONTHLY_OVERVIEW_CARDS: MonthlySettlementOverviewCard[] = [
  { label: '当月出清量', value: '3,234.13', unit: 'MW', changeText: '较上月 1.23%', changeDirection: 'down', tag: '出清负荷', tagClass: 'text-cyan-400 bg-cyan-950', valueClass: 'text-white' },
  { label: '当月交易合同', value: '45', unit: '个', changeText: '较上月 1.23%', changeDirection: 'down', tag: '交易合同', tagClass: 'text-amber-400 bg-amber-950', valueClass: 'text-white' },
  { label: '当月参与交易用户', value: '32', unit: '户', changeText: '较上月 1.23%', changeDirection: 'down', tag: '交易用户', tagClass: 'text-emerald-400 bg-emerald-950', valueClass: 'text-white' },
  { label: '当月执行电量', value: '34,823.09', unit: 'kW/h', changeText: '较上月 33.52%', changeDirection: 'up', tag: '执行电量', tagClass: 'text-indigo-400 bg-indigo-950', valueClass: 'text-cyan-300' },
  { label: '当月执行均价', value: '2.98', unit: '元/kW/h', changeText: '较上月 33.52%', changeDirection: 'up', tag: '执行均价', tagClass: 'text-purple-400 bg-purple-950', valueClass: 'text-amber-300' },
  { label: '当月结算费用', value: '32,323.14', unit: '元', changeText: '较上月 43.52%', changeDirection: 'up', tag: '结算费用', tagClass: 'text-rose-400 bg-rose-950', valueClass: 'text-emerald-300' },
];

/** 月度结算明细记录，按近期记录降序排列 */
export const MONTHLY_SETTLEMENT_RECORDS: MonthlySettlementRecord[] = [
  { id: 1, code: '2323121212', name: '青海盐湖化工高载能总厂', type: '工业', hours: 18, trades: 3, energy: '3,257.12', profit: '2,398.09', bonus: '1,200.09', total: '3,598.18', status: '待生成' },
  { id: 2, code: '4323121122', name: '柴达木盆地智慧算力集群', type: '商业', hours: 4, trades: 1, energy: '1,122.31', profit: '2,398.09', bonus: '987.09', total: '3,385.18', status: '待生成' },
  { id: 3, code: '092298382', name: '格尔木畜牧居辛中心', type: '农业', hours: 12, trades: 4, energy: '7,892.09', profit: '2,398.09', bonus: '1,024.58', total: '3,422.67', status: '待确认' },
  { id: 4, code: '1209230932', name: '西宁经济开发区大数据中心', type: '科技', hours: 10, trades: 6, energy: '1,283.12', profit: '2,398.09', bonus: '456.09', total: '2,854.18', status: '待结算' },
  { id: 5, code: '2323121213', name: '青海绿能高载能车间', type: '工业', hours: 3, trades: 3, energy: '521.12', profit: '2,398.09', bonus: '1,200.09', total: '3,598.18', status: '已结算' },
  { id: 6, code: '4323121125', name: '青海云计算枢纽节点', type: '商业', hours: 23, trades: 10, energy: '3,452.42', profit: '2,398.09', bonus: '987.09', total: '3,385.18', status: '待生成' },
  { id: 7, code: '092298389', name: '共和县光伏配套农业基地', type: '农业', hours: 18, trades: 12, energy: '3,257.12', profit: '2,398.09', bonus: '1,024.58', total: '3,422.67', status: '待结算' },
  { id: 8, code: '1209230944', name: '青海省智能算力中心', type: '科技', hours: 4, trades: 6, energy: '1,122.31', profit: '2,398.09', bonus: '456.09', total: '2,854.18', status: '待确认' },
  { id: 9, code: '2323121219', name: '茫崖市特种冶炼厂', type: '工业', hours: 12, trades: 3, energy: '7,892.09', profit: '2,398.09', bonus: '1,200.09', total: '3,598.18', status: '待结算' },
  { id: 10, code: '4323121133', name: '德令哈储能产业园', type: '商业', hours: 10, trades: 1, energy: '1,283.12', profit: '2,398.09', bonus: '987.09', total: '3,385.18', status: '已结算' },
];

/** 月结算对账单弹窗默认记录 */
export const DEFAULT_BILL_ITEM: MonthlySettlementBillItem = {
  code: '2309209392',
  name: '青海盐湖化工高载能总厂',
  type: '工业大用户',
  region: '区域一',
  account: '2399239293929329229',
  bank: '招商银行西宁分行城西支行',
  contact: '张伟鹏',
  phone: '139****8231',
  energy: '23,929.98 kW/h',
  revenue: '23,929.98 元',
  bonus: '3,929.98 元',
  total: '27,929.98 元 (贰万柒仟玖佰贰拾玖元玖角捌分)',
  period: '2026年10月'
};

/** 月结算对账单交易与电量明细行，按近期执行日期降序排列 */
export const MONTHLY_BILL_TRADE_ROWS: MonthlySettlementTradeRow[] = [
  { type: '中长期', code: 'ZCQ20261016001', date: '10-16', energy: '322.98', price: '2.12', cost: '623.09' },
  { type: '日前', code: 'RQ20261016002', date: '10-16', energy: '322.98', price: '2.12', cost: '623.09' },
  { type: '日内', code: 'RN20261016003', date: '10-16', energy: '322.98', price: '2.12', cost: '623.09' },
  { type: '月度', code: 'YD20261016004', date: '10-16', energy: '322.98', price: '2.12', cost: '623.09' },
  { type: '中长期', code: 'ZCQ20261016005', date: '10-16', energy: '322.98', price: '2.12', cost: '623.09' },
];

/** 账单状态选项：由结算明细状态去重推导，批量生成/结算后计数自动跟随 */
export function getMonthlyStatusOptions(records: MonthlySettlementRecord[]): FilterOption[] {
  return buildFilterOptions(records, (r) => r.status, '全部状态');
}

/** 用户类型选项：由结算明细用户类型去重推导并带条数 */
export function getMonthlyTypeOptions(records: MonthlySettlementRecord[]): FilterOption[] {
  return buildFilterOptions(records, (r) => r.type, '全部用户类型');
}

/** 按账单状态、用户类型与关键字筛选月度结算明细，关键字可搜编号、名称、类型与状态 */
export function filterMonthlySettlements(
  records: MonthlySettlementRecord[],
  statusFilter: string,
  searchQuery: string,
  typeFilter: string = '全部'
): MonthlySettlementRecord[] {
  const query = searchQuery.trim().toLowerCase();
  return records.filter((record) => {
    if (!matchesFilter(statusFilter, record.status)) return false;
    if (!matchesFilter(typeFilter, record.type)) return false;
    if (
      query &&
      !record.code.toLowerCase().includes(query) &&
      !record.name.toLowerCase().includes(query) &&
      !record.type.toLowerCase().includes(query) &&
      !record.status.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });
}

/** 千分位金额字符串转数值 */
function parseAmount(value: string): number {
  const parsed = Number.parseFloat(value.replace(/,/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
}

/** 数值格式化为千分位金额字符串 */
function formatAmount(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 筛选后明细的合计：调控电量、调控收益、奖励收益与总收益随筛选实时汇总 */
export function summarizeMonthlySettlements(
  records: MonthlySettlementRecord[]
): MonthlySettlementSummary {
  const sums = records.reduce(
    (acc, record) => ({
      energy: acc.energy + parseAmount(record.energy),
      profit: acc.profit + parseAmount(record.profit),
      bonus: acc.bonus + parseAmount(record.bonus),
      total: acc.total + parseAmount(record.total),
    }),
    { energy: 0, profit: 0, bonus: 0, total: 0 }
  );
  return {
    count: records.length,
    energy: formatAmount(sums.energy),
    profit: formatAmount(sums.profit),
    bonus: formatAmount(sums.bonus),
    total: formatAmount(sums.total),
  };
}
