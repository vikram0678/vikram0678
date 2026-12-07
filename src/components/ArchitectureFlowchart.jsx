import React, { useState } from 'react';
import {
  ArrowDown,
  Play,
  CheckCircle2,
  Database,
  Cpu,
  Zap,
  Server,
  Radio,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

/**
 * Modern Visual Architecture Flowchart
 * Renders an intuitive, clean, colorful diagram (like Figma/Lucidchart/Mermaid)
 * with distinct shapes, pastel colors, and directional data connectors.
 */
export const ArchitectureFlowchart = ({ projectId, isSimulating, activeSimStage, onTriggerSimulation }) => {
  const [selectedNode, setSelectedNode] = useState(null);

  // 1. ChatArchive Flowchart (ID: 2)
  if (projectId === 2) {
    const nodes = [
      {
        id: 0,
        title: 'Client Chat Stream',
        subtitle: 'HTTP/2 & WebSockets',
        role: 'Inbound Stream',
        icon: Zap,
        shape: 'pill',
        colors: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
        activeGlow: 'ring-2 ring-emerald-500 bg-emerald-500/20',
        detail: 'Inbound customer chat messages and automated bot conversational transcripts.'
      },
      {
        id: 1,
        title: 'FastAPI Ingestion Gateway',
        subtitle: 'Non-Blocking ASGI Handshake',
        role: '<18ms 202 ACK',
        icon: Server,
        shape: 'rect',
        colors: 'bg-sky-500/10 border-sky-500/40 text-sky-700 dark:text-sky-300',
        activeGlow: 'ring-2 ring-sky-500 bg-sky-500/20',
        detail: 'Authenticates JWT tokens, rate-limits with token buckets, and returns HTTP 202 Accepted in <18ms without blocking.'
      },
      {
        id: 2,
        title: 'Redis In-Memory Task Queue',
        subtitle: 'FIFO Task Broker & Buffer',
        role: 'Burst Buffer',
        icon: Radio,
        shape: 'diamond',
        colors: 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300',
        activeGlow: 'ring-2 ring-amber-500 bg-amber-500/20',
        detail: 'Buffers ingestion spikes up to 10k messages/min, shielding downstream compute workers from traffic surges.'
      },
      {
        id: 3,
        title: 'Celery Distributed Workers',
        subtitle: 'spaCy NER + 384d Embeddings',
        role: 'Async NLP Compute',
        icon: Cpu,
        shape: 'rect',
        colors: 'bg-purple-500/10 border-purple-500/40 text-purple-700 dark:text-purple-300',
        activeGlow: 'ring-2 ring-purple-500 bg-purple-500/20',
        detail: 'Prefork worker processes parse conversation turns, extract entities with spaCy, and generate dense vectors.'
      }
    ];

    const storageNodes = [
      {
        id: 4,
        title: 'PostgreSQL Relational DB',
        subtitle: 'Audit Logs & SQL Metadata',
        role: 'ACID Storage',
        icon: Database,
        colors: 'bg-indigo-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
        activeGlow: 'ring-2 ring-indigo-500 bg-indigo-500/20',
        detail: 'Persists relational conversational history, agent tags, and timestamps for exact SQL reporting.'
      },
      {
        id: 5,
        title: 'Qdrant Vector DB',
        subtitle: 'Cosine HNSW ANN Index',
        role: 'Semantic Search',
        icon: Sparkles,
        colors: 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300',
        activeGlow: 'ring-2 ring-rose-500 bg-rose-500/20',
        detail: 'Indexes 384-dimensional dense vectors to power sub-45ms Top-K approximate nearest neighbor discovery.'
      }
    ];

    return (
      <div className="p-5 sm:p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-4 shadow-sm">
        {/* Flowchart Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)]/50 pb-3">
          <div>
            <h4 className="font-display font-bold text-sm sm:text-base text-[var(--text)] tracking-tight">
              ChatArchive System Architecture Flowchart
            </h4>
            <p className="text-xs text-[var(--muted)]">
              Visual dataflow pipeline from inbound transcript to dual-engine persistence:
            </p>
          </div>
          <button
            onClick={onTriggerSimulation}
            disabled={isSimulating}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${isSimulating
                ? 'bg-[var(--surface-2)] text-[var(--subtle)] cursor-not-allowed'
                : 'bg-[var(--accent)] text-white hover:opacity-90'
              }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isSimulating ? 'Streaming...' : 'Simulate Pipeline Flow'}</span>
          </button>
        </div>

        {/* Visual Flowchart Canvas */}
        <div className="relative py-2 flex flex-col items-center space-y-2 select-none">
          {/* Node 1: Client Chat Stream */}
          <FlowchartNode
            node={nodes[0]}
            isActive={activeSimStage === 0}
            isSelected={selectedNode?.id === 0}
            onClick={() => setSelectedNode(nodes[0])}
          />

          <Connector label="HTTP / WebSockets" />

          {/* Node 2: FastAPI Gateway */}
          <FlowchartNode
            node={nodes[1]}
            isActive={activeSimStage === 1}
            isSelected={selectedNode?.id === 1}
            onClick={() => setSelectedNode(nodes[1])}
          />

          <Connector label="Enqueue Raw Payload" />

          {/* Node 3: Redis Queue */}
          <FlowchartNode
            node={nodes[2]}
            isActive={activeSimStage === 2}
            isSelected={selectedNode?.id === 2}
            onClick={() => setSelectedNode(nodes[2])}
          />

          <Connector label="Prefork Worker Dispatch" />

          {/* Node 4: Celery Workers */}
          <FlowchartNode
            node={nodes[3]}
            isActive={activeSimStage === 3}
            isSelected={selectedNode?.id === 3}
            onClick={() => setSelectedNode(nodes[3])}
          />

          {/* Fork Connector */}
          <div className="flex flex-col items-center my-1 w-full max-w-md">
            <div className="h-3 w-px bg-[var(--line)]" />
            <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--muted)] bg-[var(--surface)] px-2 py-0.5 rounded-full border border-[var(--line)] shadow-2xs">
              Bifurcated Storage Write
            </div>
            <div className="h-2 w-px bg-[var(--line)]" />
            <div className="w-3/4 h-px bg-[var(--line)]" />
            <div className="flex justify-between w-3/4">
              <div className="h-3 w-px bg-[var(--line)]" />
              <div className="h-3 w-px bg-[var(--line)]" />
            </div>
          </div>

          {/* Dual Storage Sinks (Side by Side) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
            <FlowchartNode
              node={storageNodes[0]}
              isActive={activeSimStage === 4}
              isSelected={selectedNode?.id === 4}
              onClick={() => setSelectedNode(storageNodes[0])}
            />
            <FlowchartNode
              node={storageNodes[1]}
              isActive={activeSimStage === 4}
              isSelected={selectedNode?.id === 5}
              onClick={() => setSelectedNode(storageNodes[1])}
            />
          </div>
        </div>

        {/* Selected Node Spec Inspector */}
        {selectedNode && (
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] space-y-1 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-xs text-[var(--text)] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {selectedNode.title}
              </span>
              <span className="font-mono text-[10px] text-[var(--accent)] font-semibold">
                {selectedNode.role}
              </span>
            </div>
            <p className="font-sans text-xs text-[var(--muted)] leading-relaxed">
              {selectedNode.detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  // 2. VIGIL-FLOOD Flowchart (ID: 15)
  if (projectId === 15) {
    const nodes = [
      {
        id: 0,
        title: 'IoT River Gauges & Sensors',
        subtitle: 'Hydrostatic Pressure & Rainfall',
        role: 'Physical Ingress',
        icon: Zap,
        shape: 'pill',
        colors: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
        detail: 'In-stream river sensors streaming hydrostatic pressure and rainfall packets.'
      },
      {
        id: 1,
        title: 'WebSocket Live Gateway',
        subtitle: 'FastAPI Async Streaming (60 FPS)',
        role: 'Real-Time Ingestion',
        icon: Server,
        shape: 'rect',
        colors: 'bg-sky-500/10 border-sky-500/40 text-sky-700 dark:text-sky-300',
        detail: 'High-frequency telemetry ingestion computing 15-min rolling rate of water rise.'
      },
      {
        id: 2,
        title: 'Kinematic Wave & Bi-LSTM AI',
        subtitle: 'Physics Mass Conservation Core',
        role: 'Hydrologic Modeling',
        icon: Cpu,
        shape: 'rect',
        colors: 'bg-purple-500/10 border-purple-500/40 text-purple-700 dark:text-purple-300',
        detail: 'Enforces physical channel mass conservation coupled with Bi-LSTM flood forecasting.'
      },
      {
        id: 3,
        title: 'Autonomous Dead-Man Switch',
        subtitle: 'Instant Satellite Failover (<3s)',
        role: '0ms Downtime',
        icon: ShieldCheck,
        shape: 'diamond',
        colors: 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300',
        detail: 'Detects destroyed physical river sensors and pivots dashboards to satellite radar with 0ms downtime.'
      }
    ];

    const outputNodes = [
      {
        id: 4,
        title: '3D Mountain Twin Dashboard',
        subtitle: 'Tactical Situation Center',
        role: 'Command UI',
        icon: Database,
        colors: 'bg-indigo-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
        detail: 'Real-time 3D mountain twin rendering flood wavefronts and uphill safe shelter paths.'
      },
      {
        id: 5,
        title: 'LoRaWAN Edge Sirens',
        subtitle: 'NDMA CAP-SACHET Protocol',
        role: 'Offline Siren Alert',
        icon: Radio,
        colors: 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300',
        detail: 'Solar-backed 868MHz LoRaWAN sirens sounding community evacuations with zero internet connection.'
      }
    ];

    return (
      <div className="p-5 sm:p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)]/50 pb-3">
          <div>
            <h4 className="font-display font-bold text-sm sm:text-base text-[var(--text)] tracking-tight">
              VIGIL-FLOOD Hydrologic Physics & Failover Flowchart
            </h4>
            <p className="text-xs text-[var(--muted)]">
              Sensor ingestion, physics core, and autonomous dead-man satellite rerouting:
            </p>
          </div>
          <button
            onClick={onTriggerSimulation}
            disabled={isSimulating}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${isSimulating
                ? 'bg-[var(--surface-2)] text-[var(--subtle)] cursor-not-allowed'
                : 'bg-[var(--accent)] text-white hover:opacity-90'
              }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isSimulating ? 'Streaming...' : 'Simulate Failover Flow'}</span>
          </button>
        </div>

        <div className="relative py-2 flex flex-col items-center space-y-2 select-none">
          <FlowchartNode
            node={nodes[0]}
            isActive={activeSimStage === 0}
            isSelected={selectedNode?.id === 0}
            onClick={() => setSelectedNode(nodes[0])}
          />

          <Connector label="WebSocket Telemetry (60 FPS)" />

          <FlowchartNode
            node={nodes[1]}
            isActive={activeSimStage === 1}
            isSelected={selectedNode?.id === 1}
            onClick={() => setSelectedNode(nodes[1])}
          />

          <Connector label="Mass Conservation Hydrograph" />

          <FlowchartNode
            node={nodes[2]}
            isActive={activeSimStage === 2}
            isSelected={selectedNode?.id === 2}
            onClick={() => setSelectedNode(nodes[2])}
          />

          <Connector label="Heartbeat Timeout (>3000ms)" />

          <FlowchartNode
            node={nodes[3]}
            isActive={activeSimStage === 3}
            isSelected={selectedNode?.id === 3}
            onClick={() => setSelectedNode(nodes[3])}
          />

          <div className="flex flex-col items-center my-1 w-full max-w-md">
            <div className="h-3 w-px bg-[var(--line)]" />
            <div className="font-mono text-[9px] uppercase tracking-wider text-[var(--muted)] bg-[var(--surface)] px-2 py-0.5 rounded-full border border-[var(--line)] shadow-2xs">
              Emergency Broadcast Dispatch
            </div>
            <div className="h-2 w-px bg-[var(--line)]" />
            <div className="w-3/4 h-px bg-[var(--line)]" />
            <div className="flex justify-between w-3/4">
              <div className="h-3 w-px bg-[var(--line)]" />
              <div className="h-3 w-px bg-[var(--line)]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
            <FlowchartNode
              node={outputNodes[0]}
              isActive={activeSimStage === 4}
              isSelected={selectedNode?.id === 4}
              onClick={() => setSelectedNode(outputNodes[0])}
            />
            <FlowchartNode
              node={outputNodes[1]}
              isActive={activeSimStage === 4}
              isSelected={selectedNode?.id === 5}
              onClick={() => setSelectedNode(outputNodes[1])}
            />
          </div>
        </div>

        {selectedNode && (
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] space-y-1 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-xs text-[var(--text)] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {selectedNode.title}
              </span>
              <span className="font-mono text-[10px] text-[var(--accent)] font-semibold">
                {selectedNode.role}
              </span>
            </div>
            <p className="font-sans text-xs text-[var(--muted)] leading-relaxed">
              {selectedNode.detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  // 3. Pydantic-Recovery-Router Flowchart (ID: 16)
  if (projectId === 16) {
    const nodes = [
      {
        id: 0,
        title: 'Raw AI / LLM Output Stream',
        subtitle: 'Probabilistic JSON Response',
        role: 'AI Ingress',
        icon: Zap,
        shape: 'pill',
        colors: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300',
        detail: 'Unstructured JSON generated by upstream generative AI with non-deterministic types.'
      },
      {
        id: 1,
        title: 'Pydantic v2 Compiled Core',
        subtitle: 'Rust AST Schema Gate (<5ms)',
        role: 'Validation Gate',
        icon: ShieldCheck,
        shape: 'rect',
        colors: 'bg-sky-500/10 border-sky-500/40 text-sky-700 dark:text-sky-300',
        detail: 'High-speed Rust validator checks types, boundary values, and missing fields.'
      },
      {
        id: 2,
        title: 'AST Error Reflection Compiler',
        subtitle: 'Isolates Minimal JSON Diff',
        role: 'Error Distillation',
        icon: Cpu,
        shape: 'rect',
        colors: 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300',
        detail: 'Extracts exact missing fields and validation errors into a minimal retry diff prompt.'
      },
      {
        id: 3,
        title: 'Self-Healing Micro-Retry Loop',
        subtitle: 'LLM Reflection Feedback (T=0.0)',
        role: '98% Error Reduction',
        icon: Sparkles,
        shape: 'diamond',
        colors: 'bg-purple-500/10 border-purple-500/40 text-purple-700 dark:text-purple-300',
        detail: 'Prompts the LLM with the error diff, guiding the model to self-heal its payload.'
      },
      {
        id: 4,
        title: 'Clean PostgreSQL Database',
        subtitle: 'Verified Downstream Storage',
        role: 'Zero Corruption',
        icon: Database,
        shape: 'rect',
        colors: 'bg-indigo-500/10 border-indigo-500/40 text-indigo-700 dark:text-indigo-300',
        detail: 'Commits validated, schema-compliant records with zero downstream database crashes.'
      }
    ];

    return (
      <div className="p-5 sm:p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)]/50 pb-3">
          <div>
            <h4 className="font-display font-bold text-sm sm:text-base text-[var(--text)] tracking-tight">
              Pydantic-Recovery-Router Self-Healing Flowchart
            </h4>
            <p className="text-xs text-[var(--muted)]">
              Schema interception, AST error distillation, and self-healing micro-retries:
            </p>
          </div>
          <button
            onClick={onTriggerSimulation}
            disabled={isSimulating}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${isSimulating
                ? 'bg-[var(--surface-2)] text-[var(--subtle)] cursor-not-allowed'
                : 'bg-[var(--accent)] text-white hover:opacity-90'
              }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isSimulating ? 'Validating...' : 'Simulate Healing Loop'}</span>
          </button>
        </div>

        <div className="relative py-2 flex flex-col items-center space-y-2 select-none">
          <FlowchartNode
            node={nodes[0]}
            isActive={activeSimStage === 0}
            isSelected={selectedNode?.id === 0}
            onClick={() => setSelectedNode(nodes[0])}
          />

          <Connector label="Intercept Raw AI Payload" />

          <FlowchartNode
            node={nodes[1]}
            isActive={activeSimStage === 1}
            isSelected={selectedNode?.id === 1}
            onClick={() => setSelectedNode(nodes[1])}
          />

          <Connector label="Validation Failed -> Extract Diff" />

          <FlowchartNode
            node={nodes[2]}
            isActive={activeSimStage === 2}
            isSelected={selectedNode?.id === 2}
            onClick={() => setSelectedNode(nodes[2])}
          />

          <Connector label="Bounded Reflection Micro-Retry" />

          <FlowchartNode
            node={nodes[3]}
            isActive={activeSimStage === 3}
            isSelected={selectedNode?.id === 3}
            onClick={() => setSelectedNode(nodes[3])}
          />

          <Connector label="Self-Healed Payload Verified" />

          <FlowchartNode
            node={nodes[4]}
            isActive={activeSimStage === 4}
            isSelected={selectedNode?.id === 4}
            onClick={() => setSelectedNode(nodes[4])}
          />
        </div>

        {selectedNode && (
          <div className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-2)] space-y-1 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-xs text-[var(--text)] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {selectedNode.title}
              </span>
              <span className="font-mono text-[10px] text-[var(--accent)] font-semibold">
                {selectedNode.role}
              </span>
            </div>
            <p className="font-sans text-xs text-[var(--muted)] leading-relaxed">
              {selectedNode.detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  return null;
};

// Reusable Visual Flowchart Node Component (Pill or Rounded Box with distinct pastel tints)
const FlowchartNode = ({ node, isActive, isSelected, onClick }) => {
  const Icon = node.icon;
  const isPill = node.shape === 'pill';
  const isDiamond = node.shape === 'diamond';

  return (
    <div
      onClick={onClick}
      className={`w-full max-w-sm transition-all duration-200 cursor-pointer p-3 sm:p-3.5 border text-center shadow-xs ${isPill ? 'rounded-full px-6' : isDiamond ? 'rounded-2xl border-dashed' : 'rounded-xl'
        } ${node.colors} ${isActive
          ? 'ring-2 ring-emerald-500 scale-102 shadow-md bg-emerald-500/25'
          : isSelected
            ? 'ring-2 ring-[var(--accent)] scale-101 shadow-sm'
            : 'hover:scale-101 hover:shadow-sm'
        }`}
    >
      <div className="flex items-center justify-center gap-2">
        {Icon && <Icon className="w-4 h-4 shrink-0 opacity-80" />}
        <span className="font-display font-bold text-xs sm:text-sm tracking-tight">
          {node.title}
        </span>
      </div>
      <div className="font-mono text-[10px] opacity-75 mt-0.5">
        {node.subtitle}
      </div>
    </div>
  );
};

// Reusable Vertical Dataflow Connector Arrow
const Connector = ({ label }) => (
  <div className="flex flex-col items-center py-0.5">
    <div className="h-2 w-px bg-[var(--line)]" />
    {label && (
      <span className="font-mono text-[9px] text-[var(--muted)] bg-[var(--surface)] px-2 py-0.5 rounded-full border border-[var(--line)] shadow-2xs my-0.5 whitespace-nowrap">
        {label}
      </span>
    )}
    <div className="h-2 w-px bg-[var(--line)]" />
    <ArrowDown className="w-3.5 h-3.5 text-[var(--accent)] animate-pulse" />
  </div>
);

export default ArchitectureFlowchart;
