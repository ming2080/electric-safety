import { FlexibleLoadDispatchAssessment, FlexibleLoadDispatchConfig } from '../types';

/** 柔性调控目标功率滑杆配置：范围、步进、默认值与刻度标注统一在此维护 */
export const FLEXIBLE_LOAD_DISPATCH: FlexibleLoadDispatchConfig = {
  minKw: 200,
  maxKw: 2500,
  stepKw: 50,
  defaultKw: 1200,
  marks: [
    { valueKw: 200, label: '微调' },
    { valueKw: 1200, label: '平衡' },
    { valueKw: 2500, label: '最大极限' },
  ],
};

/** 故障处置工单条码编号：弹窗页眉与生成成功提示共用同一编号 */
export const FAULT_WORK_ORDER_SERIAL = '2026101600001';

/** 把目标功率钳制到调控配置范围内并按步进取整，避免下发超限指令 */
export function clampDispatchPower(valueKw: number): number {
  const { minKw, maxKw, stepKw } = FLEXIBLE_LOAD_DISPATCH;
  const stepped = Math.round(valueKw / stepKw) * stepKw;
  return Math.min(maxKw, Math.max(minKw, stepped));
}

/**
 * 评估目标调控功率与所选区域可中断潜力的匹配程度：
 * 超出潜力时下发也无法足额响应，提示调度员下调目标或切换区域。
 */
export function assessDispatchPower(
  targetKw: number,
  interruptibleKw: number
): FlexibleLoadDispatchAssessment {
  const ratioPercent =
    interruptibleKw === 0 ? 0 : Math.round((targetKw / interruptibleKw) * 1000) / 10;
  if (ratioPercent > 100) {
    return {
      ratioPercent,
      level: '超出潜力',
      message: `目标功率已超出该区域可中断潜力（${ratioPercent}%），下发后无法足额响应，建议下调目标或切换区域`
    };
  }
  if (ratioPercent > 80) {
    return {
      ratioPercent,
      level: '偏高',
      message: `目标功率占可中断潜力的 ${ratioPercent}%，接近上限，请确认终端群可足额响应`
    };
  }
  return {
    ratioPercent,
    level: '合理',
    message: `目标功率占可中断潜力的 ${ratioPercent}%，在可调范围内`
  };
}
