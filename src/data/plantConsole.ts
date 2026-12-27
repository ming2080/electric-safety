import type { PlantConsoleProfile, PlantTelemetrySummary } from '../types';

/**
 * 电厂侧控制台电站档案：下拉选项、调度编号、并网电压与实时出力
 * 统一由此抽离，切换电站时侧栏遥测与顶部横幅随所选档案联动。
 * 首个电站沿用原页面写死数值（5,145 kW / 3,210.5 kW / 110kV）。
 */
export const PLANT_CONSOLE_PROFILES: PlantConsoleProfile[] = [
  {
    name: '共和新能源光伏电站#1',
    capacityKw: 5145,
    realtimeOutputKw: 3210.5,
    dispatchCode: 'QH-GRID-PLANT-09422',
    gridVoltage: '110kV',
  },
  {
    name: '德令哈风电储能一体化',
    capacityKw: 4283,
    realtimeOutputKw: 2876.4,
    dispatchCode: 'QH-GRID-PLANT-09435',
    gridVoltage: '110kV',
  },
  {
    name: '柴达木光热示范基地',
    capacityKw: 3321,
    realtimeOutputKw: 1742.8,
    dispatchCode: 'QH-GRID-PLANT-09451',
    gridVoltage: '35kV',
  },
  {
    name: '格尔木光伏产业园',
    capacityKw: 7198,
    realtimeOutputKw: 5630.2,
    dispatchCode: 'QH-GRID-PLANT-09468',
    gridVoltage: '220kV',
  },
];

export const DEFAULT_PLANT_NAME = PLANT_CONSOLE_PROFILES[0].name;

/** 按名称取电站档案，未命中时回退到首个电站，避免切换后遥测为空 */
export function findPlantProfile(name: string): PlantConsoleProfile {
  return PLANT_CONSOLE_PROFILES.find((plant) => plant.name === name) ?? PLANT_CONSOLE_PROFILES[0];
}

/** 负荷率、剩余可调容量与运行状态均由实时出力占额定容量比例推导 */
export function summarizePlantTelemetry(plant: PlantConsoleProfile): PlantTelemetrySummary {
  const loadRate = plant.capacityKw > 0 ? (plant.realtimeOutputKw / plant.capacityKw) * 100 : 0;
  return {
    loadRate,
    statusLabel: loadRate >= 85 ? '高负荷运行中' : loadRate >= 40 ? '正常发电中' : '低负荷运行中',
    remainingKw: Math.max(plant.capacityKw - plant.realtimeOutputKw, 0),
  };
}

/** kW 数值统一千分位展示，保留一位小数与原页面口径一致 */
export function formatPlantKw(value: number): string {
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
