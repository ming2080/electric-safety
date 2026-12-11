import {
  DashboardBusinessRecord
} from '../types';

/** 首页近期业务记录与历史明细：出清/结算明细，按时间降序排列 */
export const DASHBOARD_BUSINESS_RECORDS: DashboardBusinessRecord[] = [
  { time: '2026-10-16 15:00', code: 'REC-20261016-09', title: '日前现货出清/日内调峰', power: '320.0 kW', price: '385.00 元/MWh', total: '123,200.00 元', totalYuan: 123200, status: '已生效结算' },
  { time: '2026-10-16 11:00', code: 'REC-20261016-04', title: '高峰时段电能消纳', power: '450.0 kW', price: '392.50 元/MWh', total: '176,625.00 元', totalYuan: 176625, status: '已生效结算' },
  { time: '2026-10-15 18:00', code: 'REC-20261015-88', title: '晚高峰充放电调度', power: '280.0 kW', price: '378.00 元/MWh', total: '105,840.00 元', totalYuan: 105840, status: '已归档' },
  { time: '2026-10-15 12:00', code: 'REC-20261015-42', title: '辅助服务调峰响应', power: '200.0 kW', price: '415.00 元/MWh', total: '83,000.00 元', totalYuan: 83000, status: '已归档' },
  { time: '2026-10-14 17:00', code: 'REC-20261014-71', title: '日内现货盘口出清', power: '300.0 kW', price: '382.00 元/MWh', total: '114,600.00 元', totalYuan: 114600, status: '已归档' },
];

/** 首页近期业务记录汇总：当单金额合计与已生效结算单数，随记录数据实时汇总 */
export function summarizeBusinessRecords(records: DashboardBusinessRecord[]): {
  totalAmount: number;
  settledCount: number;
} {
  return {
    totalAmount: records.reduce((sum, item) => sum + item.totalYuan, 0),
    settledCount: records.filter(item => item.status === '已生效结算').length,
  };
}
