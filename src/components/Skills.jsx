import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Database, Network, Binary, Sparkles } from 'lucide-react';

const skillLayers = [
  {
    layerTag: "Layer 01 // Latent Representation",
    title: "Generative AI & Agent Orchestration",
    icon: Sparkles,
    metrics: "Precision: 99.4% • Loss: 0.009",
    color: "cyan",
    items: [
      "LangGraph", "Multi-Agent Workflows", "RAG Pipelines", "Model Context Protocol (MCP)", 
      "Prompt Engineering", "PyTorch", "TensorFlow", "Hugging Face Transformers"
    ]
  },
  {
    layerTag: "Layer 02 // Execution & Serving",
    title: "High-Throughput Backend & Distributed Systems",
    icon: Network,
    metrics: "Async I/O • Latency: <35ms",
    color: "purple",
    items: [
      "FastAPI", "Flask", "Celery", "Redis Pub/Sub", "Docker", 
      "WebSockets", "Node.js", "RESTful Architecture"
    ]
  },
  {
    layerTag: "Layer 03 // Memory & Embeddings",
    title: "Vector Stores & Persistent State",
    icon: Database,
    metrics: "Semantic Recall: 98.8% • pgvector",
    color: "teal",
    items: [
      "ChromaDB", "PostgreSQL", "pgvector", "MySQL", 
      "MongoDB", "Firebase", "Semantic Chunking"
    ]
  },
  {
    layerTag: "Layer 04 // Base Parameter Weights",
    title: "Languages & Algorithmic Foundations",
    icon: Binary,
    metrics: "Optimal Convergence • Core CS",
    color: "emerald",
    items: [
      "Python", "JavaScript", "C++", "Java", 
      "Data Structures", "Algorithms", "CI/CD & GitHub Actions", "Git"
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase tracking-widest mb-2">
          <Layers size={16} />
          <span>Model Layers // Trained Weights</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
          Trained Capabilities & Tensor Weights
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {skillLayers.map((layer, index) => {
          const Icon = layer.icon;
          return (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="p-6 rounded-2xl glass-hud border-subtle card-hover relative overflow-hidden group"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-all pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono text-cyan-400 font-semibold tracking-wider uppercase">
                  {layer.layerTag}
                </span>
                <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                  {layer.metrics}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-300 group-hover:scale-105 group-hover:border-cyan-400 transition-all shadow-[0_0_15px_rgba(0,245,255,0.15)]">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold font-mono text-slate-100 group-hover:text-cyan-200 transition-colors">
                  {layer.title}
                </h3>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2 pt-2">
                {layer.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-300 bg-slate-900/80 border border-slate-800/90 hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-slate-900 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Skills;
