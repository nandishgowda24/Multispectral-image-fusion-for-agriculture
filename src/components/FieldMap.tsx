import React, { useState, useEffect } from 'react';
import { ProblemArea } from '../types';
import { 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  AlertTriangle, 
  MapPin, 
  Eye, 
  Sparkles, 
  Image as ImageIcon,
  Crosshair,
  Grid,
  Maximize2
} from 'lucide-react';

interface FieldMapProps {
  selectedLayer?: 'original' | 'fused' | 'health' | 'stress' | 'problems';
  onLayerChange?: (layer: 'original' | 'fused' | 'health' | 'stress' | 'problems') => void;
  highlightedProblemId?: string | null;
  onSelectProblem?: (problem: ProblemArea | null) => void;
  problems?: ProblemArea[];
  healthPercent?: number;
  attentionPercent?: number;
  problemPercent?: number;
  userImageUrl?: string;
  fusedImageUrl?: string;
  healthOverlayUrl?: string;
  stressOverlayUrl?: string;
  availableImages?: { id: string; name: string; url: string }[];
  onSelectActiveImage?: (url: string) => void;
  t: (key: string) => string;
}

export const FieldMap: React.FC<FieldMapProps> = ({
  selectedLayer = 'fused',
  onLayerChange,
  highlightedProblemId,
  onSelectProblem,
  problems = [],
  healthPercent = 72,
  attentionPercent = 20,
  problemPercent = 8,
  userImageUrl,
  fusedImageUrl,
  healthOverlayUrl,
  stressOverlayUrl,
  availableImages = [],
  onSelectActiveImage,
  t
}) => {
  const [internalLayer, setInternalLayer] = useState<'original' | 'fused' | 'health' | 'stress' | 'problems'>(selectedLayer);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [activeTooltip, setActiveTooltip] = useState<ProblemArea | null>(null);
  const [focusedProblem, setFocusedProblem] = useState<ProblemArea | null>(null);

  const currentLayer = onLayerChange ? selectedLayer : internalLayer;
  const setLayer = (l: 'original' | 'fused' | 'health' | 'stress' | 'problems') => {
    if (onLayerChange) onLayerChange(l);
    else setInternalLayer(l);
  };

  // Sync highlighted problem from parent
  useEffect(() => {
    if (highlightedProblemId) {
      const match = problems.find(p => p.id === highlightedProblemId);
      if (match) {
        setFocusedProblem(match);
        setActiveTooltip(match);
        setZoomLevel(1.5);
      }
    }
  }, [highlightedProblemId, problems]);

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.25, 2.2));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.25, 0.85));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setFocusedProblem(null);
  };

  const handleSelectProblem = (prob: ProblemArea) => {
    setFocusedProblem(prob);
    setActiveTooltip(prob);
    setZoomLevel(1.6);
    if (onSelectProblem) onSelectProblem(prob);
  };

  const activeImage = currentLayer === 'fused' && fusedImageUrl ? fusedImageUrl : (userImageUrl || '/sample-field/tomato_field_wide.jpg');

  // Compute transform origin based on focused problem coordinate
  const transformOrigin = focusedProblem 
    ? `${focusedProblem.coordinates.x}% ${focusedProblem.coordinates.y}%`
    : '50% 50%';

  return (
    <div className="bg-white rounded-3xl p-5 shadow-farmer border border-green-100 flex flex-col gap-4">
      {/* Header & Zoom / Reset Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-agri-100 text-agri-800 rounded-xl">
              <Crosshair className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-gray-800">{t('fieldMapTitle')}</h3>
            <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-xs font-extrabold uppercase">
              High Precision GPS & Bed Row View
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-0.5">{t('fieldMapSubtitle')}</p>
        </div>

        {/* Tactical Controls (Zoom, Reset, Grid Toggle) */}
        <div className="flex items-center gap-1.5 bg-gray-50 p-1.5 rounded-2xl border border-gray-200 self-start sm:self-auto flex-wrap">
          <button
            type="button"
            onClick={() => setShowGrid(!showGrid)}
            className={`p-2 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
              showGrid ? 'bg-agri-700 text-white shadow-xs' : 'text-gray-600 hover:bg-white'
            }`}
            title="Toggle Precision Grid"
          >
            <Grid className="w-4 h-4" />
            <span className="hidden md:inline">Grid</span>
          </button>

          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom Out"
            className="p-2 hover:bg-white rounded-xl text-gray-600 transition shadow-sm hover:text-agri-700"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold px-2 text-gray-700">{Math.round(zoomLevel * 100)}%</span>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom In"
            className="p-2 hover:bg-white rounded-xl text-gray-600 transition shadow-sm hover:text-agri-700"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            aria-label="Reset View"
            className="p-2 hover:bg-white rounded-xl text-gray-600 transition shadow-sm hover:text-agri-700"
            title="Reset Field Overview"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Multiple Uploaded Photos Selector */}
      {availableImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5">
          <span className="text-xs font-bold text-gray-500 whitespace-nowrap flex items-center gap-1">
            <ImageIcon className="w-3.5 h-3.5 text-agri-600" />
            <span>Field Photos:</span>
          </span>
          {availableImages.map((img, i) => {
            const isSelected = img.url === userImageUrl;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => onSelectActiveImage && onSelectActiveImage(img.url)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-agri-700 text-white shadow-sm ring-2 ring-agri-300'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                <span>Photo {i + 1}</span>
                <span className="text-[10px] opacity-75">({img.name.slice(0, 14)}...)</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Layer Toggle Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setLayer('original')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
            currentLayer === 'original'
              ? 'bg-agri-700 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <span>📷</span> {t('layerOriginal')}
        </button>

        <button
          type="button"
          onClick={() => setLayer('fused')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
            currentLayer === 'fused'
              ? 'bg-agri-700 text-white shadow-md ring-2 ring-agri-400'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <span>✨</span> {t('layerFused')}
        </button>

        <button
          type="button"
          onClick={() => setLayer('health')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
            currentLayer === 'health'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <span>🌱</span> {t('layerHealth')}
        </button>

        <button
          type="button"
          onClick={() => setLayer('stress')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
            currentLayer === 'stress'
              ? 'bg-amber-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <span>💧</span> {t('layerStress')}
        </button>

        <button
          type="button"
          onClick={() => setLayer('problems')}
          className={`px-4 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
            currentLayer === 'problems'
              ? 'bg-red-600 text-white shadow-md ring-2 ring-red-300'
              : 'bg-red-50 text-red-700 hover:bg-red-100'
          }`}
        >
          <span>🎯</span> {t('layerProblems')}
        </button>
      </div>

      {/* Precision Location Quick-Jump HUD */}
      <div className="bg-gradient-to-r from-emerald-50 via-gray-50 to-amber-50 rounded-2xl p-3 border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="font-bold text-gray-700 whitespace-nowrap flex items-center gap-1">
            <Crosshair className="w-4 h-4 text-emerald-700" />
            <span>Precise Attention Points:</span>
          </span>
          {problems.map((p, idx) => {
            const isSelected = focusedProblem?.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectProblem(p)}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-sm ring-2 ring-emerald-300'
                    : 'bg-white hover:bg-gray-100 text-gray-800 border border-gray-200'
                }`}
              >
                <span>{p.severity === 'high' ? '🔴' : '🟡'}</span>
                <span>Spot #{idx + 1}: Row {p.rowNumber || idx + 1} ({p.coordinates.x.toFixed(1)}% E)</span>
              </button>
            );
          })}
        </div>

        {focusedProblem && (
          <button
            type="button"
            onClick={handleResetZoom}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 underline whitespace-nowrap"
          >
            ← View Entire Field
          </button>
        )}
      </div>

      {/* Main Interactive Map Viewport with Precision Targeting */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-slate-950 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-inner select-none">
        <div
          className="w-full h-full transition-transform duration-500 ease-out relative"
          style={{ 
            transform: `scale(${zoomLevel})`,
            transformOrigin
          }}
        >
          {/* Base Layer: Real Uploaded Field Photo */}
          <img
            src={activeImage}
            alt="Uploaded Field Imagery"
            className={`w-full h-full object-cover transition-all duration-300 ${
              currentLayer === 'fused' ? 'contrast-125 saturate-125' : ''
            }`}
          />

          {/* Layer 3: Dynamic Health Heatmap Overlay */}
          {currentLayer === 'health' && (
            <div className="absolute inset-0 pointer-events-none animate-in fade-in duration-300">
              {healthOverlayUrl ? (
                <img
                  src={healthOverlayUrl}
                  alt="Health Heatmap Overlay"
                  className="w-full h-full object-cover mix-blend-multiply opacity-85"
                />
              ) : (
                <div className="w-full h-full bg-emerald-500/35 mix-blend-color-dodge" />
              )}
            </div>
          )}

          {/* Layer 4: Dynamic Moisture & Plant Stress Heatmap Overlay */}
          {currentLayer === 'stress' && (
            <div className="absolute inset-0 pointer-events-none animate-in fade-in duration-300">
              {stressOverlayUrl ? (
                <img
                  src={stressOverlayUrl}
                  alt="Stress Heatmap Overlay"
                  className="w-full h-full object-cover mix-blend-screen opacity-90"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-amber-500/40 via-rose-500/30 to-transparent mix-blend-color-dodge" />
              )}
            </div>
          )}

          {/* Optional Tactical 10% Coordinate Grid Overlay */}
          {showGrid && (
            <div className="absolute inset-0 pointer-events-none grid grid-cols-10 grid-rows-10 opacity-30">
              {Array.from({ length: 100 }).map((_, i) => (
                <div key={i} className="border border-white/25 relative">
                  {i % 10 === 0 && (
                    <span className="absolute top-0.5 left-0.5 text-[8px] text-white/70 font-mono">
                      R{Math.floor(i / 10) + 1}
                    </span>
                  )}
                  {i < 10 && (
                    <span className="absolute bottom-0.5 right-0.5 text-[8px] text-white/70 font-mono">
                      C{i + 1}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Active Layer Tag Badge */}
          <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-2 border border-white/20 z-10 pointer-events-none">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              {currentLayer === 'original' && 'Original Field Photo (RGB)'}
              {currentLayer === 'fused' && 'Multispectral Enhanced Fused View'}
              {currentLayer === 'health' && 'Crop Canopy Health Heatmap'}
              {currentLayer === 'stress' && 'Moisture & Plant Stress Layer'}
              {currentLayer === 'problems' && 'Precision Field Hotspots & Contours'}
            </span>
          </div>

          {/* Precision Bounding Boxes Around Detected Stress Patches */}
          {(currentLayer === 'problems' || currentLayer === 'stress' || focusedProblem) && (
            <div className="absolute inset-0 pointer-events-none z-10">
              {problems.map((prob) => {
                const isSelected = focusedProblem?.id === prob.id;
                const box = prob.boundingBox || { 
                  x: prob.coordinates.x - 7, 
                  y: prob.coordinates.y - 6, 
                  width: 14, 
                  height: 12 
                };

                return (
                  <div
                    key={`box-${prob.id}`}
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.width}%`,
                      height: `${box.height}%`
                    }}
                    className={`absolute rounded-xl transition-all duration-300 border-2 ${
                      isSelected
                        ? 'border-rose-400 bg-rose-500/25 ring-4 ring-rose-400/40 shadow-lg'
                        : prob.severity === 'high'
                        ? 'border-rose-500/80 bg-rose-500/15 border-dashed'
                        : 'border-amber-400/80 bg-amber-500/15 border-dashed'
                    }`}
                  >
                    <span className="absolute -top-3.5 left-1 px-1.5 py-0.2 bg-black/80 text-white rounded text-[9px] font-mono font-bold tracking-tight">
                      Sector {prob.rowNumber ? `Row ${prob.rowNumber}` : 'Zone'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Precision Crosshair Target Markers at Exact Centroids */}
          {(currentLayer === 'problems' || currentLayer === 'fused' || currentLayer === 'health' || currentLayer === 'stress') && (
            <div className="absolute inset-0 pointer-events-auto z-20">
              {problems.map((prob, idx) => {
                const isSelected = focusedProblem?.id === prob.id;
                const isHigh = prob.severity === 'high';
                const isMed = prob.severity === 'medium';

                return (
                  <div
                    key={prob.id}
                    onClick={() => handleSelectProblem(prob)}
                    style={{
                      left: `${prob.coordinates.x}%`,
                      top: `${prob.coordinates.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    className="absolute cursor-pointer group transition-transform z-20"
                  >
                    {/* Pulsing Sonar Ring */}
                    <div
                      className={`absolute -inset-4 rounded-full animate-ping opacity-65 ${
                        isHigh ? 'bg-rose-500' : isMed ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                    />

                    {/* Optical Crosshair Reticle (when selected or hovered) */}
                    <div className={`relative flex items-center justify-center transition-all ${
                      isSelected ? 'scale-125' : 'group-hover:scale-110'
                    }`}>
                      {/* Crosshair Target Circle */}
                      <div className={`w-12 h-12 rounded-full border-2 transition-all flex items-center justify-center shadow-2xl ${
                        isSelected 
                          ? 'border-white bg-rose-600 text-white ring-4 ring-rose-400 animate-pulse' 
                          : isHigh 
                          ? 'border-white bg-rose-600 text-white' 
                          : 'border-white bg-amber-500 text-white'
                      }`}>
                        <Crosshair className="w-6 h-6 stroke-[2.5]" />
                      </div>

                      {/* Precision Pointing Pin Needle */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white shadow-md" />

                      {/* Numeric Badge # */}
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white text-gray-900 rounded-full text-[10px] font-black flex items-center justify-center shadow-md">
                        {idx + 1}
                      </span>
                    </div>

                    {/* Coordinate & Bed Row Floating Pill */}
                    <div className={`absolute top-14 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-white text-[10px] font-bold whitespace-nowrap shadow-xl border pointer-events-none transition-all ${
                      isSelected
                        ? 'bg-black/90 border-emerald-400 ring-2 ring-emerald-400/40 text-emerald-300'
                        : 'bg-black/80 border-white/20'
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>{prob.zone}</span>
                      </div>
                      <div className="text-[9px] text-gray-400 font-mono mt-0.5">
                        X: {prob.coordinates.x.toFixed(1)}% · Y: {prob.coordinates.y.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* North Direction Compass */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-2 shadow-md border border-gray-200 flex flex-col items-center z-10 pointer-events-none">
            <span className="text-[10px] font-black text-rose-600">N</span>
            <div className="w-1.5 h-6 bg-gradient-to-b from-rose-500 to-gray-400 rounded-full my-0.5" />
            <span className="text-[9px] font-bold text-gray-500">S</span>
          </div>
        </div>

        {/* Floating Active Area Detail Card */}
        {activeTooltip && (
          <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 bg-white/95 backdrop-blur-md rounded-3xl p-5 shadow-2xl border-2 border-emerald-500 z-30 transition-all animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className={`p-2 rounded-xl text-lg ${
                  activeTooltip.severity === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  <Crosshair className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 block">
                    Precision GPS Location
                  </span>
                  <h4 className="font-black text-gray-900 text-base leading-tight">
                    {t(activeTooltip.titleKey)}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTooltip(null);
                  setFocusedProblem(null);
                }}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold p-1 rounded-lg hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-600 mt-2.5 leading-relaxed font-medium">
              {t(activeTooltip.descKey)}
            </p>

            {/* Precision Metrics Box */}
            <div className="mt-3 bg-gray-50 rounded-xl p-2.5 border border-gray-200/80 space-y-1 text-xs">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-gray-500">Row & Sector:</span>
                <span className="text-gray-900 font-bold">{activeTooltip.zone}</span>
              </div>
              <div className="flex items-center justify-between font-semibold font-mono text-[11px]">
                <span className="text-gray-500">Exact Coordinates:</span>
                <span className="text-emerald-700 font-bold">
                  {activeTooltip.coordinates.x.toFixed(1)}% East, {activeTooltip.coordinates.y.toFixed(1)}% South
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-gray-200">
                <span className="text-gray-500">Spectral Indicator:</span>
                <span className="text-gray-700 font-bold">{activeTooltip.techMetric}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className={`px-2.5 py-1 rounded-full font-bold uppercase text-[10px] ${
                activeTooltip.severity === 'high' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {activeTooltip.severity === 'high' ? 'High Severity Action Required' : 'Moderate Attention Needed'}
              </span>

              <button
                type="button"
                onClick={() => setZoomLevel(prev => (prev > 1.5 ? 1 : 1.8))}
                className="text-emerald-700 font-bold hover:underline flex items-center gap-1"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{zoomLevel > 1.5 ? 'Reset Zoom' : 'Zoom In 1.8x'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Legend & Percentage Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-100 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">{t('legendHealthy')}</p>
              <p className="text-xs text-emerald-600">Active vegetative canopy</p>
            </div>
          </div>
          <span className="text-2xl font-black text-emerald-700">{healthPercent}%</span>
        </div>

        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-amber-500 ring-4 ring-amber-100 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-amber-800 uppercase tracking-wider">{t('legendNeedsAttention')}</p>
              <p className="text-xs text-amber-600">Moisture / growth deficit</p>
            </div>
          </div>
          <span className="text-2xl font-black text-amber-700">{attentionPercent}%</span>
        </div>

        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-rose-500 ring-4 ring-rose-100 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-rose-800 uppercase tracking-wider">{t('legendPossibleProblem')}</p>
              <p className="text-xs text-rose-600">Discolored / chlorosis anomaly</p>
            </div>
          </div>
          <span className="text-2xl font-black text-rose-700">{problemPercent}%</span>
        </div>
      </div>
    </div>
  );
};
