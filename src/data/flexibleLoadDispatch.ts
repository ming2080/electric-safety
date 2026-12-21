import { FlexibleLoadDispatchConfig } from '../types';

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
