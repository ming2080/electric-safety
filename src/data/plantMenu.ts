import type { PlantMenuGroupId, PlantMenuItem } from '../types';

/** 电厂侧左侧菜单分组配置：分组展开状态初始值与菜单项统一抽离 */
export const PLANT_MENU_DEFAULT_EXPANDED: Record<PlantMenuGroupId, boolean> = {
  energy_diag: true,
  resources: true,
  settlement: true,
};

export const PLANT_ENERGY_DIAG_MENU: PlantMenuItem[] = [
  { id: 'energy_monitoring', label: '能耗监测分析' },
  { id: 'energy_diagnosis', label: '能效诊断分析与策略' },
];

export const PLANT_RESOURCE_MENU: PlantMenuItem[] = [
  { id: 'realtime_monitoring', label: '运行实时监测' },
  { id: 'flexible_load', label: '柔性负荷调控' },
  { id: 'alarm_disposal', label: '故障告警与处置' },
  { id: 'work_order', label: '处置工单管理' },
];

export const PLANT_SETTLEMENT_MENU: PlantMenuItem[] = [
  { id: 'monthly_settlement', label: '月结算对账管理' },
  { id: 'daily_clearing', label: '日清分数据管理' },
];

/** 已有独立页面的电厂侧页签，其余页签走通用业务详情兜底视图 */
export const PLANT_IMPLEMENTED_TABS: ReadonlySet<string> = new Set([
  'overview',
  'energy_monitoring',
  'realtime_monitoring',
  'flexible_load',
  'alarm_disposal',
  'work_order',
  'market_trading',
  'monthly_settlement',
  'daily_clearing',
]);

/** 电厂侧页签标题字典：含菜单项与兜底视图的历史页签，替代页内三元链 */
export const PLANT_TAB_LABELS: Record<string, string> = {
  overview: '全景概览',
  market_trading: '市场化交易',
  user_resource: '用户资源管理',
  device_ledger: '设备台账管理',
  data_collection: '数据采集管理',
  pv_plant: '光伏电站实时监测',
  wind_plant: '风力发电站实时监测',
  storage_plant: '储能与水力站监测',
  units: '机组实时运行参数',
  forecast: '功率预测与计划对比',
  alerts: '设备告警与隐患处置',
  day_ahead: '日前现货市场申报',
  intraday: '日内现货交易盘口',
  ancillary: '辅助服务 (调峰/调频) 申报',
  clearing_res: '出清与成交结果查看',
  settlement_bills: '电厂侧电子结算账单',
  revenue: '收益偏差与考核分析',
  ...Object.fromEntries(
    [...PLANT_ENERGY_DIAG_MENU, ...PLANT_RESOURCE_MENU, ...PLANT_SETTLEMENT_MENU].map((item) => [
      item.id,
      item.label,
    ]),
  ),
};

export function plantTabLabel(tabId: string): string {
  return PLANT_TAB_LABELS[tabId] ?? '业务数据详情查看';
}
