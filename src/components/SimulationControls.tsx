import React from 'react';
import { SimulationParams } from '../types';
import { 
  PRESET_SCENARIOS, 
  PresetScenarioKey 
} from '../utils/simulationEngine';
import { 
  Droplets, 
  Sun, 
  Sprout, 
  CloudRain, 
  Play, 
  RotateCcw, 
  Sparkles, 
  SlidersHorizontal,
  Flame,
  Check
} from 'lucide-react';

interface SimulationControlsProps {
  params: SimulationParams;
  onChange: (key: keyof SimulationParams, value: any) => void;
  onApplyPreset: (presetKey: PresetScenarioKey) => void;
  onRunSimulation: () => void;
  onReset: () => void;
  isLoading?: boolean;
  activePreset?: PresetScenarioKey;
  t: (key: string) => string;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  params,
  onChange,
  onApplyPreset,
  onRunSimulation,
  onReset,
  isLoading = false,
  activePreset = 'custom',
  t
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-agri-200 shadow-farmer space-y-6">
      {/* 1. 1-Click Realistic Agronomic Scenarios Header */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-black text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>1-Click Weather & Water Scenarios</span>
          </label>
          <span className="text-[11px] font-bold text-agri-700 bg-agri-50 px-2 py-0.5 rounded-full border border-agri-200">
            Fast Farmer Presets
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESET_SCENARIOS.map(preset => {
            const isSelected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset.id)}
                disabled={isLoading}
                className={`p-3 rounded-2xl border-2 transition-all flex flex-col justify-between text-left ${
                  isSelected
                    ? 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-300 shadow-sm'
                    : 'bg-gray-50/80 border-gray-200 hover:bg-white hover:border-gray-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{preset.icon}</span>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-black text-gray-900 block mt-1 leading-snug">
                    {preset.label}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-gray-500 mt-2 block">
                  {preset.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Custom Parameter Sliders / Selectors */}
      <div className="pt-2 border-t border-gray-100 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <SlidersHorizontal className="w-4 h-4 text-agri-700" />
            <span>Or Fine-Tune Custom Field Conditions</span>
          </span>
          {activePreset !== 'custom' && (
            <span className="text-[11px] font-semibold text-gray-400">
              Preset applied: <strong className="text-gray-700 capitalize">{activePreset}</strong>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Water Level */}
          <div className="space-y-1.5 bg-gray-50/80 p-3 rounded-2xl border border-gray-200/80">
            <label className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span className="flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-blue-600" />
                <span>{t('simWaterLevel')}</span>
              </span>
              <span className="text-[10px] font-mono font-bold text-blue-700 capitalize">{params.waterLevel}</span>
            </label>
            <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-gray-200">
              {(['dry', 'normal', 'high'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChange('waterLevel', lvl)}
                  disabled={isLoading}
                  className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                    params.waterLevel === lvl
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {lvl === 'dry' ? 'Low' : lvl === 'normal' ? 'Med' : 'High'}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Temperature */}
          <div className="space-y-1.5 bg-gray-50/80 p-3 rounded-2xl border border-gray-200/80">
            <label className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span className="flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>{t('simTemp')}</span>
              </span>
              <span className="text-[10px] font-mono font-bold text-amber-700 capitalize">{params.temperature}</span>
            </label>
            <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-gray-200">
              {(['low', 'normal', 'high'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChange('temperature', lvl)}
                  disabled={isLoading}
                  className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                    params.temperature === lvl
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {lvl === 'low' ? 'Cool' : lvl === 'normal' ? 'Norm' : 'Hot'}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Fertilizer / Nutrients */}
          <div className="space-y-1.5 bg-gray-50/80 p-3 rounded-2xl border border-gray-200/80">
            <label className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span className="flex items-center gap-1.5">
                <Sprout className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t('simFertilizer')}</span>
              </span>
              <span className="text-[10px] font-mono font-bold text-emerald-700 capitalize">{params.fertilizer}</span>
            </label>
            <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-gray-200">
              {(['low', 'normal', 'high'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChange('fertilizer', lvl)}
                  disabled={isLoading}
                  className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                    params.fertilizer === lvl
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {lvl === 'low' ? 'Low' : lvl === 'normal' ? 'Norm' : 'High'}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Expected Rainfall */}
          <div className="space-y-1.5 bg-gray-50/80 p-3 rounded-2xl border border-gray-200/80">
            <label className="flex items-center justify-between text-xs font-bold text-gray-800">
              <span className="flex items-center gap-1.5">
                <CloudRain className="w-3.5 h-3.5 text-teal-600" />
                <span>{t('simRainfall')}</span>
              </span>
              <span className="text-[10px] font-mono font-bold text-teal-700 capitalize">{params.rainfall}</span>
            </label>
            <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-gray-200">
              {(['low', 'normal', 'high'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChange('rainfall', lvl)}
                  disabled={isLoading}
                  className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                    params.rainfall === lvl
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {lvl === 'low' ? 'None' : lvl === 'normal' ? 'Norm' : 'Heavy'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Action Buttons: Big "Run Simulation" and "Reset" */}
      <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onReset}
          disabled={isLoading}
          className="text-xs font-bold text-gray-500 hover:text-gray-800 transition flex items-center gap-1.5 self-center sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Normal Conditions</span>
        </button>

        <button
          type="button"
          onClick={onRunSimulation}
          disabled={isLoading}
          className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl font-black text-sm shadow-md transition-all flex items-center justify-center gap-2.5 ${
            isLoading
              ? 'bg-gray-400 text-white cursor-wait animate-pulse'
              : 'bg-agri-600 hover:bg-agri-700 text-white shadow-agri-200 hover:shadow-lg active:scale-98'
          }`}
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Simulating Field Response...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Run Field Simulation</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
