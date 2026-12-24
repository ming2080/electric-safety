import { HazardItem } from '../types';

/** AI 智能诊断专家弹窗配置：模型信息与固定文案 */
export const AI_ASSISTANT_CONFIG = {
  modelName: 'Gemini 2.5 Flash',
  title: '电力安全 AI 智能诊断专家',
  subtitle: '实时分析电网缺陷、评估事故风险与生成消缺对策',
  welcomeMessage:
    '您好！我是电力安全隐患监管平台的 AI 智能专家。我可以帮您分析变电设备缺陷、评估电网过载风险、起草隐患整改通知书或解答电力安全规程（安规）。请问有什么我可以帮您的？',
  loadingMessage: 'AI 正在深度检索电网安规库与隐患数据库进行专业诊断...',
  inputPlaceholder: '输入您关于电力安全隐患、设备缺陷或安规的问题...',
  errorHint: '请确保已在 AI Studio Secrets 中配置 GEMINI_API_KEY。',
} as const;

/** 快捷诊断提示词 */
export const AI_QUICK_PROMPTS: string[] = [
  '评估当前所有重大隐患的综合风险',
  '生成夏季高温大负荷下变压器防过载预案',
  '起草一份《输电线路外力破坏隐患整改通知书》',
  '变电站端子排发热的典型原因与消缺规范',
];

/** 由隐患数据汇总 AI 请求上下文中的隐患统计 */
export function buildHazardContext(hazards: HazardItem[]): {
  totalHazards: number;
  highRiskCount: number;
  hazards: HazardItem[];
} {
  return {
    totalHazards: hazards.length,
    highRiskCount: hazards.filter((h) => h.level === '重大隐患').length,
    hazards,
  };
}

export interface HazardRiskSummary {
  total: number;
  highRisk: number;
  open: number;
  overdue: number;
  highRiskRatio: number;
}

/** 由隐患数据汇总 AI 弹窗顶部的风险概览：总数、重大、未闭环、逾期与重大占比 */
export function summarizeHazardRisk(hazards: HazardItem[], today = new Date()): HazardRiskSummary {
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const highRisk = hazards.filter((h) => h.level === '重大隐患').length;
  return {
    total: hazards.length,
    highRisk,
    open: hazards.filter((h) => h.status !== '已闭环').length,
    overdue: hazards.filter((h) => h.status !== '已闭环' && new Date(`${h.deadline}T00:00:00`).getTime() < start).length,
    highRiskRatio: hazards.length ? Math.round((highRisk / hazards.length) * 100) : 0,
  };
}
