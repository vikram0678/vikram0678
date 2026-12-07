import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Play, RefreshCw, Zap, Terminal } from 'lucide-react';

const ModelTrainingHUD = () => {
  const [epoch, setEpoch] = useState(88);
  const [loss, setLoss] = useState(0.0142);
  const [accuracy, setAccuracy] = useState(99.1);
  const [isTraining, setIsTraining] = useState(false);
  const [logs, setLogs] = useState([
    { id: 1, text: '[EPOCH 86/100] loss=0.0165 | val_acc=98.7% | lr=3.4e-4 | grad_norm=0.31', status: 'normal' },
    { id: 2, text: '[EPOCH 87/100] loss=0.0151 | val_acc=98.9% | lr=3.3e-4 | grad_norm=0.29', status: 'normal' },
    { id: 3, text: '[EPOCH 88/100] loss=0.0142 | val_acc=99.1% | lr=3.2e-4 | Checkpoint saved: v2.4-optimal.pt', status: 'success' },
  ]);

  // Points for SVG Loss Curve
  const [curvePoints] = useState([
    { x: 10, y: 75 },
    { x: 50, y: 62 },
    { x: 90, y: 50 },
    { x: 130, y: 38 },
    { x: 170, y: 28 },
    { x: 210, y: 20 },
    { x: 250, y: 16 },
    { x: 290, y: 12 },
  ]);

  const runEpochStep = () => {
    if (isTraining) return;
    setIsTraining(true);

    setTimeout(() => {
      const nextEpoch = epoch < 100 ? epoch + 1 : 100;
      const nextLoss = Math.max(0.0085, +(loss * 0.94).toFixed(4));
      const nextAcc = Math.min(99.8, +(accuracy + 0.15).toFixed(1));

      setEpoch(nextEpoch);
      setLoss(nextLoss);
      setAccuracy(nextAcc);

      const newLog = {
        id: Date.now(),
        text: `[EPOCH ${nextEpoch}/100] loss=${nextLoss} | val_acc=${nextAcc}% | lr=3.1e-4 | AdamW step executed`,
        status: nextEpoch === 100 ? 'converged' : 'step'
      };

      setLogs(prev => [...prev.slice(-3), newLog]);
      setIsTraining(false);
    }, 600);
  };

  const svgPath = curvePoints.reduce(
    (acc, curr, idx) => `${acc} ${idx === 0 ? 'M' : 'L'} ${curr.x} ${curr.y}`,
    ''
  );

  return (
    <div className="w-full max-w-4xl mx-auto my-8 rounded-2xl glass-hud border-subtle p-5 md:p-7 relative overflow-hidden shadow-2xl">
      {/* Background glow and subtle scanline */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/15 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
          </span>
          <div className="flex items-center gap-2">
            <Terminal size={18} className="text-cyan-400" />
            <span className="font-mono text-xs md:text-sm font-semibold tracking-wider text-slate-200 uppercase">
              Training Monitor // Checkpoint: Vikram-Agent-v2
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
            <Activity size={12} className="animate-pulse" />
            {epoch >= 100 ? 'CONVERGED' : 'TRAINING ACTIVE'}
          </span>
          <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-slate-800/80 text-cyan-300 border border-cyan-500/20">
            LR: 3.2e-4
          </span>
        </div>
      </div>

      {/* Main Grid: Telemetry Cards & SVG Loss Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Metric Cards (Left / Top) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-cyan-500/10 hover:border-cyan-500/30 transition-all">
            <div className="text-[11px] font-mono text-slate-400 uppercase mb-1 flex items-center justify-between">
              <span>Epoch</span>
              <span className="text-cyan-400/80">#iter</span>
            </div>
            <div className="text-2xl font-bold font-mono text-cyan-400">
              {epoch}<span className="text-xs text-slate-500 font-normal">/100</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <motion.div 
                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full"
                animate={{ width: `${epoch}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-cyan-500/10 hover:border-cyan-500/30 transition-all">
            <div className="text-[11px] font-mono text-slate-400 uppercase mb-1 flex items-center justify-between">
              <span>Cross-Entropy Loss</span>
              <Activity size={12} className="text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {loss}
            </div>
            <span className="text-[10px] font-mono text-emerald-500/80">↓ 94.2% reduction</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-cyan-500/10 hover:border-cyan-500/30 transition-all col-span-2 sm:col-span-1">
            <div className="text-[11px] font-mono text-slate-400 uppercase mb-1 flex items-center justify-between">
              <span>Validation Acc</span>
              <Zap size={12} className="text-purple-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-purple-400">
              {accuracy}%
            </div>
            <span className="text-[10px] font-mono text-purple-400/80">Optimal boundary</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-cyan-500/10 col-span-2 sm:col-span-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-cyan-400" />
              <span>GPU: NVIDIA H100 SXM5</span>
            </div>
            <div className="text-slate-400">
              VRAM: <span className="text-cyan-300">64.8 / 80 GB</span>
            </div>
            <div className="text-slate-400">
              Optimizer: <span className="text-purple-300">AdamW</span>
            </div>
          </div>
        </div>

        {/* SVG Loss Sparkline (Right) */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/70 border border-cyan-500/15 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Activity size={13} /> Loss Trajectory
            </span>
            <span className="text-[10px] text-slate-500">t-SNE Projection: 98%</span>
          </div>

          <div className="h-24 w-full flex items-center justify-center relative">
            <svg viewBox="0 0 300 90" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#00f5ff" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grid guide lines */}
              <line x1="0" y1="20" x2="300" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

              {/* Loss curve */}
              <motion.path
                d={svgPath}
                fill="none"
                stroke="#00f5ff"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />

              {/* Interactive latest point dot */}
              <circle
                cx={curvePoints[curvePoints.length - 1].x}
                cy={curvePoints[curvePoints.length - 1].y}
                r="4"
                className="fill-cyan-300 animate-ping opacity-75"
              />
              <circle
                cx={curvePoints[curvePoints.length - 1].x}
                cy={curvePoints[curvePoints.length - 1].y}
                r="4"
                className="fill-cyan-400"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-2">
            <span>Epoch 0 (Initial)</span>
            <span className="text-cyan-400 font-medium">Epoch {epoch} (Minima)</span>
          </div>
        </div>
      </div>

      {/* Terminal training log stream */}
      <div className="mt-5 p-3 rounded-lg bg-black/70 border border-slate-800 font-mono text-[11px] space-y-1">
        {logs.map((log) => (
          <div 
            key={log.id} 
            className={`flex items-center gap-2 truncate ${
              log.status === 'success' 
                ? 'text-cyan-300' 
                : log.status === 'converged' 
                ? 'text-emerald-300 font-bold' 
                : 'text-slate-400'
            }`}
          >
            <span className="text-slate-600">❯</span>
            <span>{log.text}</span>
          </div>
        ))}
      </div>

      {/* Trigger Step Button */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-xs text-slate-400 font-mono">
          Architecture: LangGraph Agent + Hybrid Vector Embeddings
        </span>
        <button
          onClick={runEpochStep}
          disabled={isTraining}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 hover:text-cyan-200 text-xs font-mono font-medium transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          {isTraining ? (
            <RefreshCw size={13} className="animate-spin text-cyan-400" />
          ) : (
            <Play size={13} className="text-cyan-400" />
          )}
          {isTraining ? 'Backpropagating...' : 'Simulate Training Step'}
        </button>
      </div>
    </div>
  );
};

export default ModelTrainingHUD;
