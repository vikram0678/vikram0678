import React from 'react';
import { Play, Pause, SkipForward, RotateCcw, Cpu, Layers, Activity, Eye } from 'lucide-react';

const TensorflowPlaygroundBar = ({
  isTraining,
  setIsTraining,
  epoch,
  loss,
  learningRate,
  setLearningRate,
  activation,
  setActivation,
  networkLayers,
  setNetworkLayers,
  visualizationMode,
  setVisualizationMode,
  onStep,
  onReset,
}) => {
  const learningRates = [0.0001, 0.001, 0.01, 0.1];
  const activations = ['GELU', 'SwiGLU', 'ReLU', 'Softmax'];

  const modifyLayerNeurons = (layerIdx, delta) => {
    setNetworkLayers((prev) => {
      const updated = [...prev];
      const newCount = Math.max(2, Math.min(8, updated[layerIdx] + delta));
      updated[layerIdx] = newCount;
      return updated;
    });
  };

  return (
    <div className="w-full bg-[#080c18]/90 backdrop-blur-xl border-b border-cyan-500/20 px-3 sm:px-6 py-2.5 z-40 relative">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        {/* Left: Play/Pause/Step/Reset loop & Epoch Counter */}
        <div className="flex items-center gap-2">
          {/* Main Play/Pause Button */}
          <button
            onClick={() => setIsTraining(!isTraining)}
            className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
              isTraining
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_15px_rgba(0,245,255,0.4)]'
            }`}
            title={isTraining ? 'Pause Training' : 'Run Training'}
          >
            {isTraining ? <Pause size={14} /> : <Play size={14} className="fill-current" />}
            <span>{isTraining ? 'Pause' : 'Train'}</span>
          </button>

          {/* Step 1 Epoch */}
          <button
            onClick={onStep}
            disabled={isTraining}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors disabled:opacity-40 cursor-pointer"
            title="Step 1 Iteration"
          >
            <SkipForward size={14} />
          </button>

          {/* Reset Checkpoint */}
          <button
            onClick={onReset}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors cursor-pointer"
            title="Reset Epoch"
          >
            <RotateCcw size={14} />
          </button>

          {/* Epoch Counter */}
          <div className="ml-2 pl-3 border-l border-slate-800 flex items-center gap-1.5">
            <span className="text-slate-500 uppercase text-[10px]">Epoch</span>
            <span className="text-cyan-300 font-bold text-sm tracking-wider">
              {String(epoch).padStart(5, '0')}
            </span>
          </div>

          {/* Real-time Loss */}
          <div className="hidden sm:flex items-center gap-1.5 ml-2 pl-3 border-l border-slate-800">
            <span className="text-slate-500 uppercase text-[10px]">Loss</span>
            <span className="text-emerald-400 font-bold">
              {loss.toFixed(4)}
            </span>
          </div>
        </div>

        {/* Center: Hyperparameters (Learning Rate, Activation, 3D Architecture) */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Learning Rate Selector */}
          <div className="flex items-center gap-1 bg-slate-900/80 px-2 py-1 rounded-lg border border-slate-800">
            <span className="text-slate-500 text-[10px] uppercase mr-1">LR:</span>
            {learningRates.map((lr) => (
              <button
                key={lr}
                onClick={() => setLearningRate(lr)}
                className={`px-1.5 py-0.5 rounded text-[11px] transition-colors cursor-pointer ${
                  learningRate === lr
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lr}
              </button>
            ))}
          </div>

          {/* Activation Function Selector */}
          <div className="hidden md:flex items-center gap-1 bg-slate-900/80 px-2 py-1 rounded-lg border border-slate-800">
            <span className="text-slate-500 text-[10px] uppercase mr-1">Act:</span>
            {activations.map((act) => (
              <button
                key={act}
                onClick={() => setActivation(act)}
                className={`px-1.5 py-0.5 rounded text-[11px] transition-colors cursor-pointer ${
                  activation === act
                    ? 'bg-purple-500/20 text-purple-300 font-bold border border-purple-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {act}
              </button>
            ))}
          </div>

          {/* 3D Network Layer Neurons Tuner */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
            <span className="text-slate-500 text-[10px] uppercase flex items-center gap-1">
              <Layers size={12} /> H1:
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => modifyLayerNeurons(1, -1)}
                className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer text-xs"
              >
                -
              </button>
              <span className="text-cyan-300 font-semibold px-1">{networkLayers[1]}</span>
              <button
                onClick={() => modifyLayerNeurons(1, 1)}
                className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer text-xs"
              >
                +
              </button>
            </div>

            <span className="text-slate-500 text-[10px] uppercase ml-1">H2:</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => modifyLayerNeurons(2, -1)}
                className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer text-xs"
              >
                -
              </button>
              <span className="text-purple-300 font-semibold px-1">{networkLayers[2]}</span>
              <button
                onClick={() => modifyLayerNeurons(2, 1)}
                className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer text-xs"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Right: 3D Visualization Mode Switcher */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-cyan-500/20">
          <button
            onClick={() => setVisualizationMode('network')}
            className={`px-2.5 py-1 rounded text-[11px] transition-all cursor-pointer flex items-center gap-1 ${
              visualizationMode === 'network'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold shadow-[0_0_10px_rgba(0,245,255,0.2)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu size={12} />
            <span>3D Network</span>
          </button>

          <button
            onClick={() => setVisualizationMode('landscape')}
            className={`px-2.5 py-1 rounded text-[11px] transition-all cursor-pointer flex items-center gap-1 ${
              visualizationMode === 'landscape'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold shadow-[0_0_10px_rgba(0,245,255,0.2)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity size={12} />
            <span>Loss Surface</span>
          </button>

          <button
            onClick={() => setVisualizationMode('latent')}
            className={`px-2.5 py-1 rounded text-[11px] transition-all cursor-pointer flex items-center gap-1 ${
              visualizationMode === 'latent'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold shadow-[0_0_10px_rgba(0,245,255,0.2)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye size={12} />
            <span>Latent Cloud</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TensorflowPlaygroundBar;
