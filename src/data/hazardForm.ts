import { HazardLevel, HazardStatus } from '../types';

/** 电压等级下拉选项：值与展示文案 */
export const VOLTAGE_LEVEL_OPTIONS: Array<{ value: string; label: string }> = [
  { value: '500kV', label: '500kV 超高压' },
  { value: '220kV', label: '220kV 高压' },
  { value: '110kV', label: '110kV 高压' },
  { value: '35kV', label: '35kV 及以下' },
];

/** 隐患级别下拉选项：值与展示文案 */
export const HAZARD_LEVEL_OPTIONS: Array<{ value: HazardLevel; label: string }> = [
  { value: '重大隐患', label: '🔴 重大隐患' },
  { value: '较大隐患', label: '🟠 较大隐患' },
  { value: '一般隐患', label: '🟡 一般隐患' },
];

/** 当前状态下拉选项 */
export const HAZARD_STATUS_OPTIONS: HazardStatus[] = ['待整改', '整改中', '复查验收', '已闭环'];

/** 新建隐患表单默认值 */
export const DEFAULT_NEW_HAZARD = {
  station: '500kV 滨海变电站',
  voltageLevel: '500kV',
  level: '较大隐患' as HazardLevel,
  status: '待整改' as HazardStatus,
  deadline: '2026-10-30',
  responsiblePerson: '张工',
  department: '变电运维班',
  aiSuggestion: '建议立即开展红外测温与负荷监测，制定专项消缺方案。',
};
