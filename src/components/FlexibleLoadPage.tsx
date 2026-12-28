import React, { useState } from 'react';
import {
  Zap, Sliders, Activity, ShieldCheck, AlertTriangle, Play, RefreshCw,
  CheckCircle2, ArrowUpRight, Cpu, BarChart3, Radio, Layers, X, FileText
} from 'lucide-react';
import { DEFAULT_FAULT_DEVICE, FLEXIBLE_LOAD_ZONES, deriveZoneTelemetry, filterFlexibleLoadZones, flexibleLoadStatusOptions, formatKw, summarizeFlexibleLoad, zoneLoadRate } from '../data/flexibleLoad';
import { FAULT_WORK_ORDER_SERIAL, FLEXIBLE_LOAD_DISPATCH, assessDispatchPower, clampDispatchPower } from '../data/flexibleLoadDispatch';
import { FlexibleLoadZoneStatusFilter } from '../types';

interface FlexibleLoadPageProps {
  plantName: string;
  systemDateTime: string;
}

export const FlexibleLoadPage: React.FC<FlexibleLoadPageProps> = ({ plantName, systemDateTime }) => {
  const [selectedZone, setSelectedZone] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState<FlexibleLoadZoneStatusFilter>('全部状态');
  const [zoneKeyword, setZoneKeyword] = useState<string>('');
  const [targetPower, setTargetPower] = useState<number>(FLEXIBLE_LOAD_DISPATCH.defaultKw);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Work Order Modal State (Matching Screenshot)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalDevice, setModalDevice] = useState({ ...DEFAULT_FAULT_DEVICE });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleExecuteDispatch = () => {
    const dispatchKw = clampDispatchPower(targetPower);
    setTargetPower(dispatchKw);
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      showToast(`已成功向 [${plantName} - #${selectedZone}区域] 下发 ${dispatchKw.toLocaleString()}kW 柔性调控指令`);
    }, 1200);
  };

  const zones = FLEXIBLE_LOAD_ZONES;
  const summary = summarizeFlexibleLoad(zones);
  const statusOptions = flexibleLoadStatusOptions(zones);
  const filteredZones = filterFlexibleLoadZones(zones, statusFilter, zoneKeyword);
  const filteredSummary = summarizeFlexibleLoad(filteredZones);

  const currentZoneData = zones.find(z => z.id === selectedZone) || zones[0];
  const currentZoneHighLoad = currentZoneData.status === '今日负荷过高';
  const currentTelemetry = deriveZoneTelemetry(currentZoneData);
  const currentLoadRate = zoneLoadRate(currentZoneData);
  const dispatchAssessment = assessDispatchPower(targetPower, currentTelemetry.interruptibleKw);

  return (
    <div className="space-y-6 text-xs font-mono text-slate-200 animate-fadeIn relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-cyan-950/95 border border-cyan-400/80 text-cyan-200 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
          <span className="text-sm font-sans font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/30">
            <Layers className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-white font-sans">{plantName} — 柔性负荷与拓扑网架监测中心</h2>
              <span className="text-[11px] text-cyan-400 px-2 py-0.5 bg-cyan-950/80 border border-cyan-800/60 rounded-md">
                10kV母线拓扑联控
              </span>
            </div>
            <p className="text-slate-400 text-xs mt-1">
              系统时间: {systemDateTime} · 全厂总负荷: <span className="text-white font-bold">{formatKw(summary.totalLoadKw)}</span> / 总容量 {formatKw(summary.totalCapacityKw)}（负荷率 {summary.overallLoadRate}%） · 拓扑节点监控: <span className="text-emerald-400 font-bold">{summary.normalCount}个区域正常运行</span>{summary.highLoadCount > 0 && <span className="text-amber-400 font-bold"> · {summary.highLoadCount}个今日负荷过高（{summary.highLoadZoneIds.map(id => `#${id}`).join('、')}）</span>} · 接入终端 {summary.totalDevices} 个 / 主变 {summary.totalTransformers} 台
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors border border-cyan-500 font-medium text-xs cursor-pointer shadow-md shadow-cyan-900/40"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>生成故障处置工单</span>
          </button>
          <button 
            onClick={() => showToast('已刷新10kV母线拓扑与各区域遥测状态')}
            className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700 font-medium text-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>刷新拓扑</span>
          </button>
        </div>
      </div>

      {/* Topology Legend & Overview Bar */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-3 gap-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-white text-sm font-sans">10kV 厂区主母线及 {summary.zoneCount} 大网架区域拓扑监控</h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-rose-500 inline-block"></span> 母线</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-cyan-400 inline-block"></span> 配线</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 inline-block"></span> 刀闸/手车</span>
            <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 rounded border border-amber-500/40 font-bold">今日负荷过高</span></span>
          </div>
        </div>

        {/* Zone Filter Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as FlexibleLoadZoneStatusFilter)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-xs outline-none focus:border-cyan-400 cursor-pointer"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <input
            type="text"
            value={zoneKeyword}
            onChange={(e) => setZoneKeyword(e.target.value)}
            placeholder="搜索区域名称或编号，如 化工 / #2"
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 text-xs outline-none focus:border-cyan-400 w-full md:w-64"
          />
          <span className="text-[11px] text-slate-400">
            筛选后 {filteredSummary.zoneCount} 个区域 · 合计负荷 <span className="text-white font-bold">{formatKw(filteredSummary.totalLoadKw)}</span> / 容量 {formatKw(filteredSummary.totalCapacityKw)}（负荷率 {filteredSummary.overallLoadRate}%） · 接入终端 {filteredSummary.totalDevices} 个
          </span>
        </div>

        {/* Zones Interactive Selector Cards */}
        {filteredZones.length === 0 ? (
          <div className="p-6 bg-slate-950/80 border border-slate-800 rounded-xl text-center text-slate-400">
            没有符合筛选条件的区域，请调整状态或关键字
          </div>
        ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {filteredZones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setSelectedZone(zone.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                selectedZone === zone.id 
                  ? 'bg-cyan-950/80 border-cyan-400 text-white shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400' 
                  : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              {zone.status === '今日负荷过高' && (
                <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-bl">
                  过高
                </div>
              )}
              <div>
                <div className="text-[11px] text-cyan-300 font-bold mb-1">#{zone.id} 区域</div>
                <div className="text-xs font-semibold truncate">{zone.name.split(' ')[1]}</div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                <span className="text-slate-400">{formatKw(zone.loadKw)} · {zoneLoadRate(zone)}%</span>
                <span className={zone.status === '今日负荷过高' ? 'text-amber-400 font-bold' : 'text-emerald-400'}>{zone.status}</span>
              </div>
            </button>
          ))}
        </div>
        )}
      </div>

      {/* Selected Zone Deep Dive & Flexible Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 font-sans">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>{currentZoneData.name} — 柔性负荷网架调节控制台</span>
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-2.5 py-1 bg-cyan-950 text-cyan-300 hover:bg-cyan-900 border border-cyan-700/60 rounded text-[11px] transition-colors cursor-pointer"
              >
                生成该区故障处置单
              </button>
              <span className={`text-[11px] px-2 py-0.5 rounded border ${currentZoneHighLoad ? 'bg-amber-950/60 text-amber-300 border-amber-800' : 'bg-emerald-950/60 text-emerald-300 border-emerald-800'}`}>
                {currentZoneData.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-slate-400">当前区域负荷</span>
              <div className="text-xl font-bold text-amber-300 font-sans mt-1">{formatKw(currentZoneData.loadKw)}</div>
              <span className="text-[10px] text-slate-500 mt-1 block">额定容量: {formatKw(currentZoneData.capacityKw)}</span>
            </div>
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-slate-400">配电变压器/开关</span>
              <div className="text-xl font-bold text-cyan-300 font-sans mt-1">{currentZoneData.transformers} 台主变</div>
              <span className="text-[10px] text-emerald-400 mt-1 block">● 刀闸与手车运行正常</span>
            </div>
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800">
              <span className="text-slate-400">接入智能终端</span>
              <div className="text-xl font-bold text-indigo-300 font-sans mt-1">{currentZoneData.devices} 个</div>
              <span className="text-[10px] text-slate-500 mt-1 block">空调/充电桩/生产设备</span>
            </div>
          </div>

          <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">目标柔性平抑/削峰功率 (kW):</span>
              <span className="text-cyan-300 font-bold text-base font-sans tabular-nums">{targetPower.toLocaleString()} kW</span>
            </div>
            <input
              type="range"
              min={FLEXIBLE_LOAD_DISPATCH.minKw}
              max={FLEXIBLE_LOAD_DISPATCH.maxKw}
              step={FLEXIBLE_LOAD_DISPATCH.stepKw}
              value={targetPower}
              onChange={(e) => setTargetPower(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              {FLEXIBLE_LOAD_DISPATCH.marks.map(mark => (
                <span key={mark.valueKw}>{mark.valueKw.toLocaleString()} kW ({mark.label})</span>
              ))}
            </div>
            <div className={`text-[11px] px-3 py-2 rounded-lg border ${
              dispatchAssessment.level === '超出潜力'
                ? 'bg-rose-950/50 text-rose-300 border-rose-800/60'
                : dispatchAssessment.level === '偏高'
                  ? 'bg-amber-950/50 text-amber-300 border-amber-800/60'
                  : 'bg-emerald-950/40 text-emerald-300 border-emerald-800/50'
            }`}>
              调控评估（{dispatchAssessment.level}）：{dispatchAssessment.message}，该区域可中断潜力 {formatKw(currentTelemetry.interruptibleKw)}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-slate-400">
              目标区域: <span className="text-cyan-300 font-bold">{currentZoneData.name}</span> · 自动联动刀闸响应
            </div>
            <button
              onClick={handleExecuteDispatch}
              disabled={isExecuting}
              className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-medium text-xs shadow-lg shadow-cyan-900/30 transition-all cursor-pointer disabled:opacity-50"
            >
              {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
              <span>{isExecuting ? '下发调控中...' : `对 #${selectedZone} 区域下发柔性指令`}</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="font-bold text-white text-sm flex items-center gap-2 font-sans">
                <BarChart3 className="w-4 h-4 text-amber-400" />
                <span>区域子设备及告警详情</span>
              </h3>
              <span className="text-[11px] text-slate-400">实时遥测</span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="text-slate-200 font-medium">10kV 母线进线柜 #{selectedZone}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">电压: {currentTelemetry.voltageKv.toFixed(1)}kV · 电流: {currentTelemetry.currentA.toFixed(1)}A</div>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">正常</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="text-slate-200 font-medium">智能配电变压器 T{selectedZone}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">负荷率: {currentLoadRate}% · 油温: {currentTelemetry.oilTempC}°C</div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded border ${currentLoadRate >= 90 ? 'text-amber-400 bg-amber-950/60 border-amber-800' : 'text-cyan-400 bg-cyan-950/60 border-cyan-800'}`}>{currentLoadRate >= 90 ? '重载' : '运行'}</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex items-center justify-between">
                <div>
                  <div className="text-slate-200 font-medium">空调与生产负荷终端群</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">可中断潜力: {formatKw(currentTelemetry.interruptibleKw)} · 接入终端 {currentZoneData.devices} 个</div>
                </div>
                <span className="text-[10px] text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">可调</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-cyan-950/30 border border-cyan-800/40 rounded-xl text-[11px] text-cyan-300/90 leading-relaxed">
            提示: 点击上方 #1~#{summary.zoneCount} 区域卡片可切换网架分支，或随时点击“生成故障处置工单”按钮填写处置单。
          </div>
        </div>
      </div>

      {/* GENERATE FAULT DISPOSAL WORK ORDER MODAL (Matching Screenshot) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-500/60 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden animate-scaleIn text-xs">
            {/* Modal Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-sans tracking-wide">生成故障处置工单</h3>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right font-mono text-[11px] text-slate-400">
                  <div className="tracking-widest font-bold text-cyan-300">{FAULT_WORK_ORDER_SERIAL}</div>
                  <div className="text-[9px] text-slate-500">BARCODE SERIAL</div>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Form Body */}
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              {/* Section 1: 基本情况 */}
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold text-xs uppercase tracking-wider border-l-2 border-cyan-400 pl-2">
                  基本情况 (Basic Information)
                </div>
                <div className="border border-slate-800 rounded-xl overflow-hidden">
                  <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">设备名称</div>
                    <div className="p-2.5 text-white font-medium col-span-1 border-r border-slate-800">{modalDevice.name}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">设备编号</div>
                    <div className="p-2.5 text-cyan-300 font-mono col-span-1">{modalDevice.code}</div>
                  </div>
                  <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">所属区域</div>
                    <div className="p-2.5 text-slate-200 col-span-1 border-r border-slate-800">#{selectedZone} 区域 ({currentZoneData.name.split(' ')[1]})</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">所属客户</div>
                    <div className="p-2.5 text-slate-200 col-span-1">{modalDevice.customer}</div>
                  </div>
                  <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">告警等级</div>
                    <div className="p-2.5 text-rose-400 font-bold col-span-1 border-r border-slate-800">{modalDevice.level}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">告警类型</div>
                    <div className="p-2.5 text-amber-300 col-span-1">{modalDevice.alarmType}</div>
                  </div>
                  <div className="grid grid-cols-4 bg-slate-950">
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">告警时间</div>
                    <div className="p-2.5 text-slate-200 font-mono col-span-1 border-r border-slate-800">{systemDateTime}</div>
                    <div className="p-2.5 bg-slate-900/60 text-slate-400 font-semibold border-r border-slate-800 col-span-1">告警时长</div>
                    <div className="p-2.5 text-slate-200 font-mono col-span-1">{modalDevice.duration}</div>
                  </div>
                </div>
              </div>

              {/* Section 2: 故障处置 */}
              <div className="space-y-2">
                <div className="text-cyan-400 font-bold text-xs uppercase tracking-wider border-l-2 border-cyan-400 pl-2">
                  故障处置记录 (Fault Disposal & Response)
                </div>
                <div className="border border-slate-800 rounded-xl overflow-hidden space-y-px bg-slate-800">
                  <div className="grid grid-cols-4 bg-slate-950">
                    <div className="p-3 bg-slate-900/60 text-slate-400 font-semibold col-span-1 flex items-center border-r border-slate-800">故障现象</div>
                    <div className="p-2.5 col-span-3">
                      <textarea 
                        value={modalDevice.phenomenon}
                        onChange={(e) => setModalDevice({...modalDevice, phenomenon: e.target.value})}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 outline-none focus:border-cyan-400 resize-none font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 bg-slate-950">
                    <div className="p-3 bg-slate-900/60 text-slate-400 font-semibold col-span-1 flex items-center border-r border-slate-800">原因分析</div>
                    <div className="p-2.5 col-span-3">
                      <textarea 
                        value={modalDevice.analysis}
                        onChange={(e) => setModalDevice({...modalDevice, analysis: e.target.value})}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 outline-none focus:border-cyan-400 resize-none font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 bg-slate-950">
                    <div className="p-3 bg-slate-900/60 text-slate-400 font-semibold col-span-1 flex items-center border-r border-slate-800">处置过程</div>
                    <div className="p-2.5 col-span-3">
                      <textarea 
                        value={modalDevice.process}
                        onChange={(e) => setModalDevice({...modalDevice, process: e.target.value})}
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 outline-none focus:border-cyan-400 resize-none font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-4 bg-slate-950 items-center">
                    <div className="p-3 bg-slate-900/60 text-slate-400 font-semibold col-span-1 flex items-center border-r border-slate-800">是否已解决</div>
                    <div className="p-3 col-span-3 flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer text-slate-200">
                        <input 
                          type="radio" 
                          name="resolved" 
                          checked={modalDevice.isResolved === '是'} 
                          onChange={() => setModalDevice({...modalDevice, isResolved: '是'})}
                          className="accent-cyan-400"
                        />
                        <span>是</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-slate-200">
                        <input 
                          type="radio" 
                          name="resolved" 
                          checked={modalDevice.isResolved === '否'} 
                          onChange={() => setModalDevice({...modalDevice, isResolved: '否'})}
                          className="accent-cyan-400"
                        />
                        <span>否</span>
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 bg-slate-950">
                    <div className="p-3 bg-slate-900/60 text-slate-400 font-semibold col-span-1 flex items-center border-r border-slate-800">处置时间</div>
                    <div className="p-2.5 col-span-1 border-r border-slate-800 flex items-center">
                      <input 
                        type="text" 
                        value={modalDevice.disposeTime}
                        onChange={(e) => setModalDevice({...modalDevice, disposeTime: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 font-mono text-xs outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div className="p-3 bg-slate-900/60 text-slate-400 font-semibold col-span-1 flex items-center border-r border-slate-800">处置人员</div>
                    <div className="p-2.5 col-span-1 flex items-center">
                      <input 
                        type="text" 
                        value={modalDevice.operator}
                        onChange={(e) => setModalDevice({...modalDevice, operator: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 font-sans text-xs outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-end gap-3">
              <button 
                onClick={() => {
                  setModalDevice({
                    ...modalDevice,
                    phenomenon: '',
                    analysis: '',
                    process: ''
                  });
                  showToast('已重置处置工单填写内容');
                }}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition-colors cursor-pointer border border-slate-700"
              >
                重置
              </button>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  showToast(`故障处置工单 [${FAULT_WORK_ORDER_SERIAL}] 已成功生成并归档！`);
                }}
                className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-medium shadow-lg shadow-cyan-900/30 transition-all cursor-pointer"
              >
                确认生成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
