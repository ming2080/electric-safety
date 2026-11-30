import {
  DailyClearingGenerateRecord,
  DailyClearingDetailRecord,
  DailyClearingRecord,
  DailyClearingTradeRow,
  HourlyPowerSlot
} from '../types';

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
