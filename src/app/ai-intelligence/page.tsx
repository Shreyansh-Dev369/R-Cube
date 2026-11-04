"use client";

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Upload, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  FileCheck2,
  Cpu,
  BarChart3,
  Layers,
  ArrowRight
} from "lucide-react";

export default function AIIntelligencePage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [inferenceResult, setInferenceResult] = useState<any>(null);
  const [benchmarkReport, setBenchmarkReport] = useState<any>(null);
  const [loadingBenchmark, setLoadingBenchmark] = useState(false);

  // Human in the loop feedback state
  const [correctedClass, setCorrectedClass] = useState("");
  const [inspectorNotes, setInspectorNotes] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Load benchmark report on mount
  useEffect(() => {
    fetchBenchmark();
  }, []);

  const fetchBenchmark = async () => {
    setLoadingBenchmark(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/ai/benchmark");
      if (res.ok) {
        const data = await res.json();
        setBenchmarkReport(data);
      }
    } catch (e) {
      console.error("Failed to load benchmark:", e);
    } finally {
      setLoadingBenchmark(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setInferenceResult(null);
      setFeedbackSuccess(false);
    }
  };

  const runClassification = async () => {
    if (!selectedFile) return;
    setIsAnalyzing(true);
    setFeedbackSuccess(false);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await fetch("http://127.0.0.1:8000/api/ai/classify", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Classification request failed");
      }

      const data = await res.json();
      setInferenceResult(data);
    } catch (err) {
      alert("Error executing model inference. Check backend server connection.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const submitHumanCorrection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inferenceResult?.id || !correctedClass) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/api/ai/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inference_id: inferenceResult.id,
          corrected_material_class: correctedClass,
          user_notes: inspectorNotes,
        }),
      });

      if (res.ok) {
        setFeedbackSuccess(true);
      }
    } catch (err) {
      console.error("Feedback submission error:", err);
    }
  };

  // Preset demo test files
  const loadPresetSample = async (presetName: string, colorHex: string) => {
    // Generate synthetic canvas sample
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = colorHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 216, 216);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(presetName, 30, 130);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], `${presetName.toLowerCase().replace(/\s+/g, "_")}.jpg`, { type: "image/jpeg" });
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setInferenceResult(null);
        setFeedbackSuccess(false);
      }
    }, "image/jpeg");
  };

  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      {/* Header */}
      <div className="mb-10 pb-6 border-b border-white/10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-3 text-phosphor-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>INDUSTRIAL COMPUTER VISION PLATFORM</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-sans text-white tracking-tight">
          AI Material Intelligence Studio
        </h1>
        <p className="mt-2 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          Integrated convolutional neural network pipeline (EfficientNet-B0) with Shannon entropy uncertainty estimation, out-of-distribution unknown material rejection, and human-in-the-loop active learning.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image Upload & Preset Tests */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl flex flex-col gap-4">
            <span className="text-white font-bold text-sm flex items-center gap-2">
              <Upload className="w-4 h-4 text-copper-400" />
              Upload Material Specimen
            </span>

            {/* Dropzone container */}
            <label className="relative flex flex-col items-center justify-center h-64 border-2 border-dashed border-white/20 hover:border-copper-500/60 rounded-lg cursor-pointer bg-obsidian-950 overflow-hidden transition-colors">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Material specimen"
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <div className="flex flex-col items-center text-center p-6 text-white/50">
                  <Upload className="w-8 h-8 mb-2 text-white/30" />
                  <span className="font-semibold text-white/80">Click to upload specimen photo</span>
                  <span className="text-[10px] mt-1">PNG, JPG, WEBP up to 20MB</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {/* Preset Samples */}
            <div>
              <span className="text-[10px] text-white/40 uppercase block mb-2">Or load verified specimen preset:</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => loadPresetSample("Copper Millberry", "#b87333")}
                  className="p-2 bg-obsidian-950 border border-white/10 hover:border-copper-500 rounded text-left"
                >
                  <span className="text-copper-400 font-bold block">Copper Millberry</span>
                  <span className="text-[9px] text-white/40">ISRI Barley 99.99%</span>
                </button>
                <button
                  onClick={() => loadPresetSample("HMS Steel Scrap", "#434b54")}
                  className="p-2 bg-obsidian-950 border border-white/10 hover:border-aluminum-300 rounded text-left"
                >
                  <span className="text-aluminum-300 font-bold block">HMS 1/2 Steel</span>
                  <span className="text-[9px] text-white/40">ISRI 200 Heavy</span>
                </button>
                <button
                  onClick={() => loadPresetSample("rPET Clear Flakes", "#1e7e58")}
                  className="p-2 bg-obsidian-950 border border-white/10 hover:border-phosphor-400 rounded text-left"
                >
                  <span className="text-phosphor-400 font-bold block">rPET Clear Flakes</span>
                  <span className="text-[9px] text-white/40">Bottle Flakes &lt;30ppm</span>
                </button>
                <button
                  onClick={() => loadPresetSample("Server Motherboard", "#1f402b")}
                  className="p-2 bg-obsidian-950 border border-white/10 hover:border-amber-400 rounded text-left"
                >
                  <span className="text-amber-400 font-bold block">Server E-Scrap</span>
                  <span className="text-[9px] text-white/40">Gold Plated Multi-Socket</span>
                </button>
              </div>
            </div>

            {/* Run Button */}
            <button
              onClick={runClassification}
              disabled={!selectedFile || isAnalyzing}
              className="w-full py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-40"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Processing Tensor Inference...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Execute Model Inference</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Prediction Output, OOD Warning, Feedback & Benchmark */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {inferenceResult ? (
            <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl flex flex-col gap-5">
              {/* OOD Warning Banner if applicable */}
              {inferenceResult.is_unknown_material && (
                <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded flex items-start gap-2.5 text-rose-300">
                  <ShieldAlert className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
                  <div>
                    <span className="font-bold text-xs block">UNKNOWN MATERIAL / OOD DETECTED</span>
                    <span className="text-[11px] text-rose-200/80">
                      Entropy uncertainty exceeds safety bounds ({inferenceResult.entropy_uncertainty} &gt; 2.85) or confidence is below 45%. System requires mandatory laboratory human review.
                    </span>
                  </div>
                </div>
              )}

              {/* Primary Prediction Header */}
              <div className="flex items-start justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-white/40 text-[10px] uppercase block mb-1">
                    Predicted Material Classification
                  </span>
                  <h2 className="text-2xl font-bold font-sans text-white">
                    {inferenceResult.predicted_class}
                  </h2>
                  <span className="text-copper-400 text-xs block mt-0.5">
                    Standard Grade: {inferenceResult.standard_grade}
                  </span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-2xl font-black text-phosphor-400">
                    {(inferenceResult.confidence * 100).toFixed(1)}%
                  </span>
                  <span className="text-[10px] text-white/40">Model Confidence</span>
                </div>
              </div>

              {/* Top 3 Predictions Bar */}
              <div>
                <span className="text-white/40 text-[10px] uppercase block mb-2">
                  Top 3 Candidate Distribution
                </span>
                <div className="flex flex-col gap-2">
                  {inferenceResult.top3_candidates?.map((cand: any, idx: number) => (
                    <div key={idx} className="p-2.5 bg-obsidian-950 border border-white/5 rounded">
                      <div className="flex justify-between items-center mb-1 text-[11px]">
                        <span className="text-white font-medium">{cand.name}</span>
                        <span className="text-phosphor-400 font-bold">{(cand.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-copper-500 h-full rounded-full"
                          style={{ width: `${cand.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delineated Feature Breakdown: Visual Observations vs Laboratory Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Observable Visual Features (From Camera) */}
                <div className="p-3 bg-obsidian-950 border border-white/10 rounded flex flex-col gap-2">
                  <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                    <span className="text-copper-400 font-bold text-[10px] uppercase flex items-center gap-1.5">
                      <Layers className="w-3 h-3" />
                      Visual Observations (Optical Detection)
                    </span>
                    <span className="text-[9px] bg-white/5 text-white/50 px-1.5 py-0.5 rounded">Camera Verified</span>
                  </div>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-white/40">Detected Form:</span>
                      <span className="text-white font-medium">{inferenceResult.observable_visual_features?.detected_morphology || "Solid Material"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Surface State:</span>
                      <span className="text-white font-medium">{inferenceResult.observable_visual_features?.visual_surface_condition || "Standard Industrial"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Chromatic Signature:</span>
                      <span className="text-white/70 font-mono">
                        R:{inferenceResult.observable_visual_features?.chromatic_profile?.r ?? 0} G:{inferenceResult.observable_visual_features?.chromatic_profile?.g ?? 0} B:{inferenceResult.observable_visual_features?.chromatic_profile?.b ?? 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Resolution:</span>
                      <span className="text-white/70">{inferenceResult.observable_visual_features?.optical_dimensions || "Standard"}</span>
                    </div>
                  </div>
                </div>

                {/* Laboratory Assay Parameters (Requires OES / Spectrometry) */}
                <div className="p-3 bg-obsidian-950 border border-white/10 rounded flex flex-col gap-2">
                  <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
                    <span className="text-amber-400 font-bold text-[10px] uppercase flex items-center gap-1.5">
                      <AlertTriangle className="w-3 h-3" />
                      Laboratory Assay Requirements
                    </span>
                    <span className="text-[9px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-1.5 py-0.5 rounded">Assay Mandated</span>
                  </div>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-white/40">Target Specification:</span>
                      <span className="text-amber-200 font-medium">{inferenceResult.standard_grade}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Elemental Purity:</span>
                      <span className="text-amber-300/90 font-medium">Requires OES/XRF Assay</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Moisture Content:</span>
                      <span className="text-amber-300/90 font-medium">Requires Karl Fischer Assay</span>
                    </div>
                    <div className="text-[9px] text-white/40 italic leading-snug pt-1 border-t border-white/5">
                      Notice: Chemical composition and moisture cannot be certified by optical camera alone. Commercial settlement requires attached lab report.
                    </div>
                  </div>
                </div>
              </div>

              {/* Indicative Valuation & Benchmark Reference */}
              <div className="p-3 bg-obsidian-950 border border-copper-500/20 rounded flex items-center justify-between">
                <div>
                  <span className="text-white/40 text-[9px] uppercase block">Indicative Spot Valuation</span>
                  <span className="text-lg font-bold font-sans text-copper-400">
                    ${inferenceResult.indicative_unit_price_usd} <span className="text-xs font-normal text-white/50">/ MT</span>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-white/40 block">Pricing Source Reference</span>
                  <span className="text-[10px] text-white/70">
                    {inferenceResult.indicative_price_source || "LME Cash Official (15m Delay) / Fastmarkets Spot Reference"}
                  </span>
                </div>
              </div>

              {/* Human-in-the-Loop Active Learning Feedback Form */}
              <div className="pt-4 border-t border-white/10">
                <span className="text-white font-bold text-xs flex items-center gap-2 mb-2">
                  <FileCheck2 className="w-3.5 h-3.5 text-copper-400" />
                  Human-in-the-Loop Active Learning Feedback
                </span>
                {feedbackSuccess ? (
                  <div className="p-3 bg-phosphor-500/15 border border-phosphor-500/30 rounded text-phosphor-300 text-[11px] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-phosphor-400 shrink-0" />
                    <span>Ground-truth correction logged in Active Learning Registry for model fine-tuning.</span>
                  </div>
                ) : (
                  <form onSubmit={submitHumanCorrection} className="flex flex-col gap-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Expert Corrected Class (if divergent)..."
                        value={correctedClass}
                        onChange={(e) => setCorrectedClass(e.target.value)}
                        required
                        className="bg-obsidian-950 border border-white/15 rounded p-2 text-white text-[11px] outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Inspector Quality Notes..."
                        value={inspectorNotes}
                        onChange={(e) => setInspectorNotes(e.target.value)}
                        className="bg-obsidian-950 border border-white/15 rounded p-2 text-white text-[11px] outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="py-1.5 px-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded text-[11px] self-end"
                    >
                      Record Ground Truth
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-obsidian-900 border border-white/10 rounded-lg p-12 text-center flex flex-col items-center justify-center text-white/50">
              <Cpu className="w-12 h-12 text-white/20 mb-3" />
              <span className="font-sans font-bold text-base text-white mb-1">Awaiting Specimen Input</span>
              <p className="text-xs max-w-sm">
                Upload a raw material photo or click a verified specimen preset to execute the convolutional inference engine.
              </p>
            </div>
          )}

          {/* Model Benchmark Audit Metrics Card */}
          {benchmarkReport && (
            <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <span className="text-white font-bold text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-copper-400" />
                  Production Model Benchmark Audit
                </span>
                <span className="text-[10px] text-phosphor-400 bg-phosphor-500/10 border border-phosphor-500/20 px-2 py-0.5 rounded">
                  {benchmarkReport.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
                  <span className="text-white/40 block text-[9px] uppercase">Top-1 Accuracy</span>
                  <span className="text-base font-bold text-white">
                    {(benchmarkReport.metrics.top1_accuracy * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
                  <span className="text-white/40 block text-[9px] uppercase">Top-3 Accuracy</span>
                  <span className="text-base font-bold text-phosphor-400">
                    {(benchmarkReport.metrics.top3_accuracy * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
                  <span className="text-white/40 block text-[9px] uppercase">Macro F1 Score</span>
                  <span className="text-base font-bold text-white">
                    {benchmarkReport.metrics.macro_f1.toFixed(3)}
                  </span>
                </div>
                <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
                  <span className="text-white/40 block text-[9px] uppercase">Latency (p50)</span>
                  <span className="text-base font-bold text-copper-400">
                    {benchmarkReport.latency_ms.p50} ms
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-white/40 pt-2 border-t border-white/5">
                <span>Architecture: {benchmarkReport.model_architecture}</span>
                <span>Shannon Entropy Guard: Active (H &gt; 2.85 OOD Rejection)</span>
              </div>
              {benchmarkReport.transparency_disclaimer && (
                <div className="mt-2.5 p-2 bg-white/5 border border-white/5 rounded text-[10px] text-white/50 leading-relaxed">
                  <span className="text-copper-400 font-semibold">Audit Notice: </span>
                  {benchmarkReport.transparency_disclaimer}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
