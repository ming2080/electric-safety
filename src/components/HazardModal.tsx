import React, { useState } from 'react';
import { X, AlertTriangle, ShieldCheck, Calendar, User, MapPin } from 'lucide-react';
import { HazardItem, HazardLevel, HazardStatus } from '../types';
import {
  DEFAULT_NEW_HAZARD,
  HAZARD_LEVEL_OPTIONS,
  HAZARD_STATUS_OPTIONS,
  VOLTAGE_LEVEL_OPTIONS,
  getDeadlineHint,
  validateHazardForm,
} from '../data/hazardForm';

interface HazardModalProps {
  hazard?: HazardItem | null;
  onClose: () => void;
  onSave: (hazard: HazardItem) => void;
}

export const HazardModal: React.FC<HazardModalProps> = ({ hazard, onClose, onSave }) => {
  const [title, setTitle] = useState(hazard?.title || '');
  const [station, setStation] = useState(hazard?.station || DEFAULT_NEW_HAZARD.station);
  const [voltageLevel, setVoltageLevel] = useState(hazard?.voltageLevel || DEFAULT_NEW_HAZARD.voltageLevel);
  const [level, setLevel] = useState<HazardLevel>(hazard?.level || DEFAULT_NEW_HAZARD.level);
  const [status, setStatus] = useState<HazardStatus>(hazard?.status || DEFAULT_NEW_HAZARD.status);
  const [deadline, setDeadline] = useState(hazard?.deadline || DEFAULT_NEW_HAZARD.deadline);
  const [responsiblePerson, setResponsiblePerson] = useState(hazard?.responsiblePerson || DEFAULT_NEW_HAZARD.responsiblePerson);
  const [department, setDepartment] = useState(hazard?.department || DEFAULT_NEW_HAZARD.department);
  const [description, setDescription] = useState(hazard?.description || '');
  const [aiSuggestion, setAiSuggestion] = useState(hazard?.aiSuggestion || '');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateHazardForm({ title, station, deadline, responsiblePerson, department, description });
    if (error) {
      setFormError(error);
      return;
    }
    setFormError('');
    const newHazard: HazardItem = {
      id: hazard?.id || `h-${Date.now()}`,
      code: hazard?.code || `HD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      title: title.trim(),
      station: station.trim(),
      voltageLevel,
      level,
      status,
      discoveredDate: hazard?.discoveredDate || new Date().toISOString().split('T')[0],
      deadline,
      responsiblePerson: responsiblePerson.trim(),
      department: department.trim(),
      description: description.trim(),
      aiSuggestion: aiSuggestion || DEFAULT_NEW_HAZARD.aiSuggestion,
      coordinates: hazard?.coordinates || { x: Math.floor(20 + Math.random() * 60), y: Math.floor(20 + Math.random() * 60) }
    };
    onSave(newHazard);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-800/80 border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">
                {hazard ? '编辑电力安全隐患信息' : '登记新电力安全隐患'}
              </h3>
              <p className="text-xs text-slate-400">{hazard ? `编号: ${hazard.code}` : '录入电网设备隐患及风险台账'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-medium text-cyan-300">隐患标题 / 缺陷描述</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：#3主变冷却器端子排发热严重"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-300">所属变电站 / 线路</label>
              <input
                type="text"
                value={station}
                onChange={(e) => setStation(e.target.value)}
                placeholder="例如：500kV 滨海变电站"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-300">电压等级</label>
              <select
                value={voltageLevel}
                onChange={(e) => setVoltageLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
              >
                {VOLTAGE_LEVEL_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-300">隐患级别</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as HazardLevel)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
              >
                {HAZARD_LEVEL_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-300">当前状态</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as HazardStatus)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
              >
                {HAZARD_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-300">整改截止日期</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                required
              />
              <p className="text-[11px] text-slate-400">{getDeadlineHint(level, deadline)}</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-cyan-300">责任人 / 班组</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={responsiblePerson}
                  onChange={(e) => setResponsiblePerson(e.target.value)}
                  placeholder="责任人"
                  className="px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                  required
                />
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="所属班组"
                  className="px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-medium text-cyan-300 flex items-center justify-between">
                <span>详细现象及现场描述</span>
                <span className="text-[11px] text-slate-500">{description.trim().length} 字</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="详细记录隐患的设备部位、现象、测试数据及潜在后果..."
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-cyan-400 resize-none"
                required
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-medium text-cyan-300 flex items-center justify-between">
                <span>AI 专家消缺建议</span>
                <span className="text-[11px] text-cyan-400">支持智能推荐</span>
              </label>
              <textarea
                value={aiSuggestion}
                onChange={(e) => setAiSuggestion(e.target.value)}
                rows={2}
                placeholder="AI 辅助生成的整改对策..."
                className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-cyan-500/30 rounded-xl text-sm text-cyan-200 focus:outline-none focus:border-cyan-400 resize-none"
              />
            </div>
          </div>

          {formError && (
            <div className="p-3 bg-red-950/70 border border-red-500/60 rounded-xl text-red-200 text-xs">{formError}</div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
            >
              保存隐患信息
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
