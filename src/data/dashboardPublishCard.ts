import {
  DashboardPublishCardLoadPoint
} from '../types';

/** 发布卡详情弹窗负荷需求明细：val 为需求负荷、bidVal 为出清负荷，单位均为 mW，按时间升序排列 */
export const DASHBOARD_PUBLISH_CARD_LOAD_POINTS: DashboardPublishCardLoadPoint[] = [
  { time: '2026-10-16 00:00', val: 80.00, bidVal: 78.50 },
  { time: '2026-10-16 00:15', val: 95.00, bidVal: 94.20 },
  { time: '2026-10-16 00:30', val: 110.00, bidVal: 108.60 },
  { time: '2026-10-16 00:45', val: 125.40, bidVal: 124.00 },
  { time: '2026-10-16 01:00', val: 115.00, bidVal: 113.80 },
  { time: '2026-10-16 01:15', val: 92.00, bidVal: 91.10 },
  { time: '2026-10-16 01:30', val: 78.00, bidVal: 77.20 },
  { time: '2026-10-16 01:45', val: 88.00, bidVal: 87.00 },
  { time: '2026-10-16 02:00', val: 112.00, bidVal: 110.50 },
  { time: '2026-10-16 02:15', val: 135.12, bidVal: 133.80 },
  { time: '2026-10-16 02:30', val: 118.00, bidVal: 116.50 },
  { time: '2026-10-16 02:45', val: 82.00, bidVal: 81.00 },
  { time: '2026-10-16 03:00', val: 58.20, bidVal: 57.50 },
  { time: '2026-10-16 03:15', val: 75.00, bidVal: 74.10 },
  { time: '2026-10-16 03:30', val: 105.00, bidVal: 103.80 },
  { time: '2026-10-16 03:45', val: 122.00, bidVal: 120.50 },
  { time: '2026-10-16 04:00', val: 118.50, bidVal: 117.00 },
  { time: '2026-10-16 04:15', val: 95.00, bidVal: 93.80 },
  { time: '2026-10-16 04:30', val: 82.00, bidVal: 81.20 },
  { time: '2026-10-16 04:45', val: 78.00, bidVal: 77.00 },
  { time: '2026-10-16 05:00', val: 92.00, bidVal: 90.80 },
  { time: '2026-10-16 05:15', val: 108.00, bidVal: 106.50 },
  { time: '2026-10-16 05:30', val: 106.00, bidVal: 104.80 },
  { time: '2026-10-16 05:45', val: 101.00, bidVal: 99.80 },
  { time: '2026-10-16 06:30', val: 96.00, bidVal: 95.10 },
];

/** 高峰负荷判定下限（mW），与弹窗图例保持一致 */
export const PUBLISH_CARD_PEAK_THRESHOLD = 115;

/** 低谷负荷判定上限（mW），与弹窗图例保持一致 */
export const PUBLISH_CARD_VALLEY_THRESHOLD = 75;

/** 单点需求相对出清的偏差比例文案，由两值实时推导，不再写死 */
export function publishCardDeviationRatio(point: DashboardPublishCardLoadPoint): string {
  const ratio = ((point.val - point.bidVal) / point.bidVal) * 100;
  return `${ratio >= 0 ? '+' : ''}${ratio.toFixed(1)}%`;
}

/** 发布卡负荷明细汇总：峰值点、高峰/低谷时段数与柱图纵轴上限均由明细实时推导 */
export function summarizePublishCardLoadPoints(points: DashboardPublishCardLoadPoint[]): {
  peakPoint: DashboardPublishCardLoadPoint;
  peakCount: number;
  valleyCount: number;
  chartMax: number;
} {
  const peakPoint = points.reduce((peak, point) => (point.val > peak.val ? point : peak), points[0]);
  return {
    peakPoint,
    peakCount: points.filter(point => point.val >= PUBLISH_CARD_PEAK_THRESHOLD).length,
    valleyCount: points.filter(point => point.val <= PUBLISH_CARD_VALLEY_THRESHOLD).length,
    chartMax: Math.ceil(peakPoint.val / 10) * 10,
  };
}
