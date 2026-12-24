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

/** 各隐患级别建议整改时限（天） */
export const HAZARD_LEVEL_DEADLINE_DAYS: Record<HazardLevel, number> = {
  '重大隐患': 7,
  '较大隐患': 15,
  '一般隐患': 30,
};

/** 距整改截止日期的剩余天数（负数表示已逾期），日期无效返回 null */
export function getDeadlineRemainingDays(deadline: string, today = new Date()): number | null {
  const target = new Date(`${deadline}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target.getTime() - start.getTime()) / 86400000);
}

/** 整改时限提示文案，由级别建议时限与剩余天数推导 */
export function getDeadlineHint(level: HazardLevel, deadline: string): string {
  const suggested = HAZARD_LEVEL_DEADLINE_DAYS[level];
  const remaining = getDeadlineRemainingDays(deadline);
  if (remaining === null) return `${level}建议 ${suggested} 天内完成整改`;
  if (remaining < 0) return `${level}建议 ${suggested} 天内整改，当前已逾期 ${-remaining} 天`;
  return `${level}建议 ${suggested} 天内整改，距截止还剩 ${remaining} 天`;
}

export interface HazardFormValues {
  title: string;
  station: string;
  deadline: string;
  responsiblePerson: string;
  department: string;
  description: string;
}

/** 隐患表单校验：必填去空白、截止日期不得早于今天，返回首个错误文案 */
export function validateHazardForm(values: HazardFormValues): string {
  if (!values.title.trim()) return '请填写隐患标题';
  if (!values.station.trim()) return '请填写所属变电站 / 线路';
  if (!values.responsiblePerson.trim() || !values.department.trim()) return '请填写责任人与所属班组';
  if (!values.description.trim()) return '请填写详细现象及现场描述';
  const remaining = getDeadlineRemainingDays(values.deadline);
  if (remaining === null) return '请选择有效的整改截止日期';
  if (remaining < 0) return '整改截止日期不得早于今天';
  return '';
}
