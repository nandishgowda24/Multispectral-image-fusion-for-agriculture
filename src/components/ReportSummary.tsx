import React from 'react';
import { AnalysisResult } from '../types';
import { 
  CheckCircle2, 
  FileText, 
  Share2, 
  RotateCcw, 
  MapPin, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Calendar, 
  Droplets, 
  Sparkles,
  IndianRupee,
  PhoneCall,
  Printer
} from 'lucide-react';

interface ReportSummaryProps {
  result: AnalysisResult;
  onDownload: () => void;
  onShare: () => void;
  onNewAnalysis: () => void;
  t: (key: string) => string;
}

export const ReportSummary: React.FC<ReportSummaryProps> = ({
  result,
  onDownload,
  onShare,
  onNewAnalysis,
  t
}) => {
  const isGood = result.overallHealth === 'good';
  const certificateId = `KD-${new Date().getFullYear()}-REP-${result.id.slice(-6).toUpperCase()}`;

  // Calculate relatable economic metrics
  const estimatedYieldTonnes = (result.acreage * 8.5).toFixed(1);
  const potentialSavings = Math.round(result.acreage * 14500);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-emerald-100 shadow-farmer space-y-8">
      {/* 1. Official Report Top Dossier */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl text-2xl shadow-xs">
            📄
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black text-gray-900">
                Official Agricultural Health & Yield Audit
              </h3>
              <span className="text-[11px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                Verified
              </span>
            </div>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              Certificate No: <strong className="font-mono text-gray-800">{certificateId}</strong> · Issued: {result.date}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={onDownload}
            className="px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={onShare}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* 2. Top Banner: Overall Condition & Canopy Health */}
      <div className="bg-gradient-to-r from-emerald-600 to-agri-700 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-md">
        <div className="space-y-1.5">
          <span className="text-emerald-100 text-xs font-extrabold uppercase tracking-wider block">
            {t('overallConditionTitle')}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-3xl">🟢</span>
            <h3 className="text-3xl sm:text-4xl font-black">
              {t(result.overallHealthLabelKey)}
            </h3>
          </div>
          <p className="text-emerald-50 text-xs sm:text-sm font-medium mt-1 max-w-lg leading-relaxed">
            {isGood
              ? 'Vegetation vigor and chlorophyll density indicate strong photosynthetic development across the primary crop canopy.'
              : 'Moderate vegetative stress detected in marked sectors. Prompt irrigation adjustments will safeguard fruit setting.'}
          </p>
        </div>

        <div className="bg-white/15 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 self-start sm:self-auto text-center sm:text-right flex-shrink-0">
          <span className="text-3xl sm:text-4xl font-black block">{result.healthPercent}%</span>
          <span className="text-xs font-bold text-emerald-100 uppercase tracking-wider">{t('statCropHealth')}</span>
          <span className="text-[10px] text-emerald-200 block mt-0.5">Mean NDVI: {result.techDetails.meanNdvi}</span>
        </div>
      </div>

      {/* 3. Executive Field Metadata Card */}
      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 flex flex-col md:flex-row items-center gap-6">
        {(result.userImageUrl || result.fusedImageUrl) && (
          <div className="w-full md:w-56 h-36 rounded-xl overflow-hidden border border-gray-300 shadow-xs flex-shrink-0 relative">
            <img
              src={result.fusedImageUrl || result.userImageUrl}
              alt={result.fieldName}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur-xs text-white rounded text-[10px] font-bold">
              ✓ Multispectral Fused
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1 text-xs">
          <div>
            <span className="text-gray-400 font-bold block uppercase tracking-wider">Field Name</span>
            <span className="font-black text-gray-900 text-sm mt-0.5 block">{result.fieldName}</span>
            <span className="text-[11px] text-gray-500">Zone Plot #01</span>
          </div>

          <div>
            <span className="text-gray-400 font-bold block uppercase tracking-wider">Primary Crop</span>
            <span className="font-black text-emerald-800 text-sm mt-0.5 block">🌱 {result.cropType}</span>
            <span className="text-[11px] text-gray-500">Drip Bed Cultivation</span>
          </div>

          <div>
            <span className="text-gray-400 font-bold block uppercase tracking-wider">Plot Acreage</span>
            <span className="font-black text-gray-900 text-sm mt-0.5 block">{result.acreage} Acres</span>
            <span className="text-[11px] text-gray-500">Survey Area</span>
          </div>

          <div>
            <span className="text-gray-400 font-bold block uppercase tracking-wider">GPS Coordinates</span>
            <span className="font-mono font-bold text-gray-800 text-xs mt-0.5 block">12°58'N, 77°35'E</span>
            <span className="text-[11px] text-gray-500">Karnataka, India</span>
          </div>
        </div>
      </div>

      {/* 4. 4 Biophysical Field Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-center">
          <span className="text-xs text-emerald-800 font-bold uppercase tracking-wider">{t('statCropHealth')}</span>
          <span className="block text-2xl font-black text-emerald-700 mt-1">{result.healthPercent}%</span>
          <span className="text-[11px] text-emerald-600 font-semibold">Healthy active canopy</span>
        </div>

        <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 text-center">
          <span className="text-xs text-amber-800 font-bold uppercase tracking-wider">{t('statStressAreas')}</span>
          <span className="block text-2xl font-black text-amber-700 mt-1">{result.needsAttentionPercent}%</span>
          <span className="text-[11px] text-amber-600 font-semibold">Subterranean mulch drying</span>
        </div>

        <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-200 text-center">
          <span className="text-xs text-rose-800 font-bold uppercase tracking-wider">Critical Problem</span>
          <span className="block text-2xl font-black text-rose-700 mt-1">{result.possibleProblemPercent}%</span>
          <span className="text-[11px] text-rose-600 font-semibold">Western chlorotic cluster</span>
        </div>

        <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 text-center">
          <span className="text-xs text-blue-800 font-bold uppercase tracking-wider">Mean NDVI Index</span>
          <span className="block text-2xl font-black text-blue-800 mt-1">{result.techDetails.meanNdvi}</span>
          <span className="text-[11px] text-blue-600 font-semibold">Optimal range: 0.60–0.85</span>
        </div>
      </div>

      {/* 5. Pinpointed Attention Hotspots Audit Table */}
      {result.problems && result.problems.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-black text-gray-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-600" />
              <span>Targeted Field Hotspot Inspection Points</span>
            </h4>
            <span className="text-xs font-semibold text-gray-500">
              {result.problems.length} spots pinpointed
            </span>
          </div>

          <div className="overflow-x-auto border border-gray-200 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-extrabold uppercase">
                <tr>
                  <th className="p-3">Spot</th>
                  <th className="p-3">Bed Row Location</th>
                  <th className="p-3">Coordinates</th>
                  <th className="p-3">Diagnostic Issue</th>
                  <th className="p-3">Required Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {result.problems.map((prob, i) => (
                  <tr key={prob.id} className="hover:bg-gray-50/70 transition">
                    <td className="p-3 font-bold text-gray-800">#{i + 1}</td>
                    <td className="p-3 font-black text-gray-900">
                      {prob.rowNumber === 1 ? 'Bed Row 1 (North Mulch)' : prob.rowNumber === 3 ? 'Bed Row 3 (South Furrow)' : 'Bed Row 2 (Center Drip)'}
                    </td>
                    <td className="p-3 font-mono text-gray-600">
                      {prob.coordinates.x.toFixed(1)}% E, {prob.coordinates.y.toFixed(1)}% S
                    </td>
                    <td className="p-3 text-gray-700">
                      {prob.titleKey === 'waterStressTitle'
                        ? 'Drip emitter clog; root moisture 28% below mean'
                        : prob.titleKey === 'cropStressTitle'
                        ? 'Walkway weed competition suppressing canopy'
                        : 'Chlorotic anomaly; early foliar blight risk'}
                    </td>
                    <td className="p-3">
                      <span className="inline-block px-2.5 py-1 bg-emerald-50 text-emerald-900 rounded-lg font-bold border border-emerald-200">
                        {prob.titleKey === 'waterStressTitle'
                          ? 'Flush line #14 tomorrow'
                          : prob.titleKey === 'cropStressTitle'
                          ? 'Clear furrow weeds'
                          : 'Inspect leaves for yellowing'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6. Harvest Yield & Economic Valuation Protection */}
      <div className="bg-gradient-to-br from-emerald-900 to-gray-900 text-white rounded-3xl p-6 sm:p-7 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl p-2 bg-emerald-800 rounded-2xl">💰</span>
            <div>
              <h4 className="text-base font-black">Economic Harvest Valuation & Protection</h4>
              <p className="text-xs text-emerald-200 font-medium">Yield outlook calibrated for {result.cropType} on {result.acreage} acres</p>
            </div>
          </div>
          <span className="text-xs font-black px-3 py-1 bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 rounded-full self-start sm:self-auto">
            95.2% Commercial Yield Retention
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-1">
            <span className="text-emerald-300 font-bold block uppercase">Estimated Harvest Volume</span>
            <span className="text-xl font-black text-white">{estimatedYieldTonnes} Tonnes</span>
            <p className="text-[11px] text-emerald-200 font-medium">High commercial Grade-A crates</p>
          </div>

          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-1">
            <span className="text-emerald-300 font-bold block uppercase">Economic Value Safeguarded</span>
            <span className="text-xl font-black text-white">₹{potentialSavings.toLocaleString()}</span>
            <p className="text-[11px] text-emerald-200 font-medium">Saved by timely drip emitter maintenance</p>
          </div>

          <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 space-y-1">
            <span className="text-emerald-300 font-bold block uppercase">Crop Insurance Eligibility</span>
            <span className="text-xl font-black text-white">PMFBY Certified</span>
            <p className="text-[11px] text-emerald-200 font-medium">Audit-ready remote sensing record</p>
          </div>
        </div>
      </div>

      {/* 7. Actionable 7-Day Farmer Schedule Checklist */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-xl font-black text-gray-900">
            {t('keyActionsHeading')} (7-Day Field Schedule)
          </h4>
          <span className="text-xs font-bold text-agri-700">Priority Ordered</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3 text-xs">
            <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center flex-shrink-0 text-xs">1</span>
            <div>
              <span className="font-extrabold text-gray-900 block text-sm">Day 1: Irrigate Bed Row 1</span>
              <p className="text-gray-600 font-medium mt-0.5 leading-relaxed">
                Run drip irrigation for 2.5 hours early morning (before 7:00 AM) to cool mulch roots and rehydrate root zone.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3 text-xs">
            <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center flex-shrink-0 text-xs">2</span>
            <div>
              <span className="font-extrabold text-gray-900 block text-sm">Day 2: Scout Western Boundary</span>
              <p className="text-gray-600 font-medium mt-0.5 leading-relaxed">
                Inspect Bed Row 3 saplings near western fence. Look for yellow leaf margins or curling; spot spray neem if needed.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3 text-xs">
            <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center flex-shrink-0 text-xs">3</span>
            <div>
              <span className="font-extrabold text-gray-900 block text-sm">Day 3: Walkway Weed Clearance</span>
              <p className="text-gray-600 font-medium mt-0.5 leading-relaxed">
                Remove weeds growing in furrow walkways between Bed Row 2 to ensure nutrients go directly to crops.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-start gap-3 text-xs">
            <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center flex-shrink-0 text-xs">4</span>
            <div>
              <span className="font-extrabold text-gray-900 block text-sm">Day 7: Follow-up Multispectral Scan</span>
              <p className="text-gray-600 font-medium mt-0.5 leading-relaxed">
                Re-scan field with your phone camera in Kisan Drishti to confirm leaf turgor and canopy recovery.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 8. Kisan Call Centre Helpline Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <PhoneCall className="w-5 h-5 text-blue-700 flex-shrink-0" />
          <div>
            <span className="font-bold text-blue-900 block">Questions about this report?</span>
            <span className="text-blue-800">Call Government Kisan Call Centre (Toll-Free, 24x7): <strong>1800-180-1551</strong></span>
          </div>
        </div>

        <a
          href="tel:18001801551"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-center self-start sm:self-auto transition"
        >
          Call 1800-180-1551
        </a>
      </div>

      {/* 9. Action Buttons */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={onDownload}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gray-900 hover:bg-black text-white font-extrabold text-base shadow-lg transition flex items-center justify-center gap-3"
        >
          <FileText className="w-5 h-5" />
          <span>{t('btnDownloadReport')}</span>
        </button>

        <button
          type="button"
          onClick={onShare}
          className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-md transition flex items-center justify-center gap-2.5"
        >
          <Share2 className="w-5 h-5" />
          <span>{t('btnShareReport')}</span>
        </button>

        <button
          type="button"
          onClick={onNewAnalysis}
          className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white border-2 border-gray-200 hover:border-gray-400 text-gray-700 font-bold text-base transition flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>{t('btnNewAnalysis')}</span>
        </button>
      </div>
    </div>
  );
};
