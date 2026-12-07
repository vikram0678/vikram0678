export const personalInfo = {
  name: "Vikram Nandimandalam",
  brandName: "VIKRAM",
  brandExt: ".DEV",
  initials: "VN",
  role: "AI Systems Engineer",
  tagline: "AI SYSTEMS ENGINEER · BACKEND · AGENTIC AI",
  headline: "I build AI systems that",
  headlineGradient: "hold up in the real world.",
  bio: "I’m Vikram Nandimandalam — an engineer focused on turning unpredictable LLM behaviour into dependable software through agentic workflows, strict validation, and resilient backend architecture.",
  email: "nandimandalamvikram6@gmail.com",
  phone: "+91 6300458294",
  tel: "+916300458294",
  location: "Kadapa, Andhra Pradesh, India",
  relocation: "Open to relocate (On-site, Remote, Hybrid)",
  socials: {
    github: "https://github.com/vikram0678",
    linkedin: "https://www.linkedin.com/in/nandimandalam-vikram/",
    email: "mailto:nandimandalamvikram6@gmail.com"
  }
};

export const proofMetrics = [
  { value: "15", label: "Production & Research Repositories" },
  { value: "0ms", label: "Live Telemetry Stream Delay" },
  { value: "< 50ms", label: "Database query latency" },
  { value: "96.7%", label: "AST payload recovery rate" }
];

export const skillCategories = [
  {
    id: "ml-dl",
    discipline: "Machine Learning & DL",
    group: "ai",
    description: "Model fine-tuning, parameter-efficient quantization, and explainability workflows.",
    skills: ["PyTorch", "Hugging Face", "Quantization · bitsandbytes", "Grad-CAM", "Transfer Learning", "Model Evaluation"]
  },
  {
    id: "agentic-ai",
    discipline: "Agentic AI & Orchestration",
    group: "ai",
    description: "Deterministic graph execution, tool-calling protocols, and robust retrieval pipelines.",
    skills: ["FastMCP", "LangGraph", "LangChain", "Claude Agent SDK", "ReAct Agents", "RAG Pipelines", "Tool Routing"]
  },
  {
    id: "backend",
    discipline: "Backend & Distributed Systems",
    group: "backend",
    description: "High-throughput asynchronous APIs, background job workers, and real-time streaming.",
    skills: ["Python · FastAPI", "Celery", "Redis Pub/Sub", "WebSockets", "REST APIs", "AsyncIO", "API Gateways"]
  },
  {
    id: "databases",
    discipline: "Databases & Persistence",
    group: "backend",
    description: "Relational data modeling, sub-50ms query indexing, and dense vector similarity search.",
    skills: ["PostgreSQL", "Redis", "Qdrant", "ChromaDB", "MySQL", "SQLite", "Composite B-Tree Indexes"]
  },
  {
    id: "devops",
    discipline: "DevOps & Developer Tools",
    group: "tools",
    description: "Containerization, isolated reproducible environments, and CI/CD automation.",
    skills: ["Docker", "Docker Compose", "Linux CLI", "Git / GitHub", "Postman", "CI/CD Pipelines"]
  },
  {
    id: "foundations",
    discipline: "Programming & Core Foundations",
    group: "foundations",
    description: "Algorithmic thinking, data structures, and foundational computer science principles.",
    skills: ["Python", "JavaScript", "C", "C++", "Java", "Data Structures & Algorithms", "OOP", "System Design Basics"]
  },
  {
    id: "languages",
    discipline: "Spoken Languages",
    group: "foundations",
    description: "Multilingual collaboration for cross-functional and global engineering teams.",
    skills: ["English (Professional)", "Telugu (Native)", "Hindi (Fluent)", "Kannada (Conversational)"]
  }
];

export const projects = [
  // 1. FLAGSHIP #1: lit-review-agents (Multi-Agent + LangGraph)
  {
    id: 0,
    index: "01",
    title: "lit-review-agents",
    category: "Multi-Agent & LLMs",
    categoryFilter: "ai agentic",
    subheading: "AUTONOMOUS RESEARCH ORCHESTRATION",
    description: "4-agent autonomous pipeline (Search, Filter, Synthesize, Critique) orchestrating academic reviews with Redis state recovery and Tenacity exponential retry backoff.",
    highlight: "Deterministic LangGraph DAG with Redis checkpointing & Tenacity retry backoff",
    visualType: "wave",
    isFlagship: true,
    tags: ["LangGraph", "Redis", "arXiv API", "Semantic Scholar", "Tenacity", "Python"],
    repo: "https://github.com/vikram0678/lit-review-agents",
    metrics: {
      primary: "4 Agents",
      label: "Autonomous LangGraph DAG",
      secondary: "100% Resume",
      sublabel: "Redis State Checkpointing"
    },
    caseStudy: {
      lead: "A multi-agent academic research workflow using LangGraph to search, filter, synthesize, and critique literature with zero hallucination and fault-tolerant Redis state persistence.",
      tags: ["LangGraph", "Multi-Agent", "Redis", "arXiv API", "Semantic Scholar", "Fault-Tolerance"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Literature reviews require multi-step reasoning across thousands of scientific papers. Single-prompt LLMs hallucinate citations, exceed context limits, and lose progress if rate limits strike mid-search. The workflow requires deterministic state coordination, external tool isolation, and automated critique loops."
        },
        {
          title: "Architecture & data flow",
          content: "The orchestrator executes a cyclic LangGraph DAG: User query triggers SearchAgent (querying arXiv & Semantic Scholar), FilterAgent screens for relevance and citation thresholds, SynthesizerAgent drafts cohesive summaries, and CritiqueAgent checks for gaps or invalid claims. Redis checkpoints the full state graph after every node execution.",
          flowSteps: ["Research Query", "SearchAgent (arXiv/Scholar)", "FilterAgent (Citation Screen)", "SynthesizerAgent (Drafting)", "CritiqueAgent & Reflection", "Redis State Checkpoint"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "1. State Persistence: Integrated Redis-backed state serialization so long-running literature searches can resume from failure points without re-querying APIs. 2. Rate-Limit Resilience: Wrapped external API calls in Tenacity with exponential backoff and jitter to stay within arXiv and Semantic Scholar 429 quotas. 3. Verification: CritiqueAgent checks claims directly against retrieved abstract embeddings."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain LangGraph state transitions, how cycles and termination criteria are bounded, how Redis serialization handles transient worker crashes, and how you evaluate multi-agent consensus vs hallucination."
        }
      ]
    }
  },

  // 2. FLAGSHIP #2: TwoTowerMovieRec (Deep Learning & Neural RecSys)
  {
    id: 1,
    index: "02",
    title: "TwoTowerMovieRec",
    category: "Deep Learning & RecSys",
    categoryFilter: "dl recsys",
    subheading: "NEURAL RETRIEVAL & COLD-START ROUTER",
    description: "Two-Tower neural retrieval recommender (PyTorch + SentenceTransformers) with a 3-tier hybrid router delivering a +245% recall@10 boost for cold-start users.",
    highlight: "Two-Tower dual neural embeddings + hybrid cold-start routing (+245% recall@10)",
    visualType: "shield",
    isFlagship: true,
    tags: ["PyTorch", "SentenceTransformers", "Two-Tower", "RecSys", "FAISS", "FastAPI"],
    repo: "https://github.com/vikram0678/TwoTowerMovieRec",
    metrics: {
      primary: "+245%",
      label: "Cold-Start Recall@10",
      secondary: "< 15ms",
      sublabel: "Vector Dot-Product Latency"
    },
    caseStudy: {
      lead: "A production neural retrieval recommendation system tackling the classic cold-start dilemma through a multi-strategy routing architecture.",
      tags: ["PyTorch", "Two-Tower", "SentenceTransformers", "FAISS", "Cold-Start", "RecSys"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Traditional collaborative filtering models crash on cold-start users with zero ratings, while pure neural models overfit when user interaction vectors are sparse. The system needed both high-capacity neural personalized retrieval for active users and grounded fallback heuristics for new users."
        },
        {
          title: "Architecture & data flow",
          content: "User Tower encodes user demographic and rating histories; Item Tower encodes movie metadata and semantic genre embeddings. A hybrid routing engine routes requests based on user history: ≥10 ratings uses the neural dual-tower cosine space, 1-9 ratings routes to content-based nearest neighbors, and 0 ratings serves Bayesian popularity baselines.",
          flowSteps: ["User Request", "History Volume Counter", "Hybrid Route Classifier", "Two-Tower Dot Product / Content Fallback", "FAISS Top-K Candidate Generation"]
        },
        {
          title: "Key engineering decisions & empirical results",
          content: "Offline evaluation on MovieLens demonstrates a +245% increase in Recall@10 for users with fewer than 5 ratings compared to a standard matrix factorization baseline. Two-Tower candidate retrieval operates in <15ms using FAISS vector indexing."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Walk through the mathematical formulation of Two-Tower dot-product loss (sampled softmax / in-batch negatives), how Item embeddings can be pre-computed offline, and how the hybrid routing threshold was empirically tuned."
        }
      ]
    }
  },

  // 3. FLAGSHIP #3: ChatArchive (Distributed Backend & Vector Search)
  {
    id: 2,
    index: "03",
    title: "ChatArchive",
    category: "Backend & MLOps",
    categoryFilter: "backend mlops",
    subheading: "ASYNC CONVERSATION INTELLIGENCE",
    description: "Customer-support conversation analytics platform with asynchronous ingestion via Celery & Redis, spaCy entity extraction, Qdrant vector indexing, and PostgreSQL.",
    highlight: "Celery/Redis worker queues + Qdrant semantic indexing decoupled from API request loop",
    visualType: "node-map",
    isFlagship: true,
    tags: ["FastAPI", "Celery", "Redis", "spaCy", "Qdrant", "PostgreSQL"],
    repo: "https://github.com/vikram0678/ChatArchive",
    liveUrl: "",
    metrics: {
      primary: "< 45ms",
      label: "Vector Cosine Search",
      secondary: "10k/min",
      sublabel: "Async Ingestion Thpt"
    },
    caseStudy: {
      lead: "A high-throughput conversation intelligence backend designed to ingest, extract, and index high-volume customer support chat logs without blocking HTTP request paths.",
      tags: ["FastAPI", "Celery", "Redis", "spaCy", "Qdrant", "PostgreSQL", "Distributed Systems"],
      media: {
        type: "video",
        youtubeUrl: "",
        mp4Url: "",
        gifUrl: "",
        title: "ChatArchive High-Throughput Async ETL & Vector Query Trace",
        badge: "Live Telemetry Feed (1080p · 60 FPS)",
        caption: "Sub-50ms vector query execution across 500k historical customer conversations."
      },
      threeTiers: {
        heading: "System Architecture (3 Synchronized Tiers)",
        subtitle: "ChatArchive decouples ingestion, worker transformations, and semantic retrieval:",
        tiers: [
          {
            name: "TIER 1: HIGH-CONCURRENCY INGESTION (<20ms)",
            badge: "ASGI Ingest",
            nodes: [
              "Client Chat Stream",
              "FastAPI Non-Blocking Gateway",
              "JWT Auth & Rate-Limit Bucket",
              "Immediate HTTP 202 Ingestion ACK"
            ]
          },
          {
            name: "TIER 2: ASYNC DISTRIBUTED WORKER POOL",
            badge: "Celery & Redis Bus",
            nodes: [
              "Redis In-Memory Task Broker",
              "Celery Background Worker Pool",
              "spaCy NLP Entity Extraction",
              "SentenceTransformers 384D Embeddings"
            ]
          },
          {
            name: "TIER 3: PERSISTENCE & SEMANTIC RETRIEVAL",
            badge: "Dual-Database Memory",
            nodes: [
              "Qdrant Vector DB (Cosine HNSW Index)",
              "PostgreSQL Relational Conversation Log",
              "Sub-45ms Top-K Hybrid Search Engine",
              "Agent Support Intelligence Dashboard"
            ]
          }
        ]
      },
      blocks: [
        {
          title: "The engineering problem",
          content: "Running heavy NLP extraction and dense vector embedding inside the synchronous web request loop introduces server timeouts, queue congestion, and dropped client connections during peak traffic spikes."
        },
        {
          title: "Architecture & data flow",
          content: "FastAPI immediately acknowledges inbound transcripts and pushes ingestion tasks to Redis. Decoupled Celery workers parse conversation turns, execute spaCy named entity recognition (NER), generate dense semantic vectors, and persist relational metadata in PostgreSQL alongside cosine vector indexes in Qdrant.",
          flowSteps: ["Client Stream", "FastAPI Gateway", "Celery / Redis Queue", "spaCy NLP & Embeddings", "Qdrant + PostgreSQL"]
        },
        {
          title: "Key engineering decisions",
          content: "Maintained dual storage: PostgreSQL handles exact SQL relational filters (agent ID, timestamps, customer tags), while Qdrant executes sub-45ms approximate nearest neighbor (ANN) search for conversational semantic discovery."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain worker concurrency scaling, Celery task idempotency, exponential retry strategies on database disconnects, and why separating vector search from relational storage improves query predictability."
        }
      ]
    }
  },

  // 4. cortex-scan (Medical AI + Deep Learning)
  {
    id: 3,
    index: "04",
    title: "cortex-scan",
    category: "Deep Learning & RecSys",
    categoryFilter: "dl recsys cv",
    subheading: "MEDICAL AI & INTERPRETABILITY",
    description: "Dual-task clinical vision system: ResNet50 pneumonia detection (93.3% accuracy, 0.98 ROC-AUC) with Grad-CAM heatmaps, plus U-Net brain tumor segmentation (Dice score: 1.0).",
    highlight: "Pneumonia classification (0.98 AUC) + U-Net tumor segmentation (Dice 1.0) with Grad-CAM",
    visualType: "shield",
    isFlagship: false,
    tags: ["PyTorch", "ResNet50", "U-Net", "Grad-CAM", "OpenCV", "Streamlit"],
    repo: "https://github.com/vikram0678/cortex-scan",
    metrics: {
      primary: "0.98",
      label: "ResNet50 ROC-AUC",
      secondary: "1.0 Dice",
      sublabel: "Tumor Segmentation Score"
    },
    caseStudy: {
      lead: "A clinical computer vision suite providing both binary pathology classification and pixel-wise anatomical segmentation with transparent visual explanation.",
      tags: ["PyTorch", "Medical AI", "Grad-CAM", "ResNet50", "U-Net", "Segmentation"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Medical diagnostic models cannot function as black boxes. Clinicians require both high diagnostic sensitivity (to minimize false negatives in pneumonia scans) and visual evidence showing exactly which anatomical regions drove the model prediction."
        },
        {
          title: "Architecture & data flow",
          content: "X-ray scans pass through a transfer-learning ResNet50 classifier with feature extraction fine-tuned on clinical chest datasets. Grad-CAM extracts gradients from the final convolutional layer to generate overlaid visual saliency maps. MRI scans pass through an encoder-decoder U-Net architecture with skip connections for tumor boundary delineation.",
          flowSteps: ["Clinical DICOM / Image", "Preprocessing & Normalization", "ResNet50 Feature Extractor", "Grad-CAM Gradient Backpropagation", "Saliency Overlay & U-Net Mask"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Achieved 93.3% validation accuracy and 0.98 ROC-AUC on pneumonia detection. U-Net segmentation achieved a 1.0 Dice coefficient on the benchmark MRI tumor dataset, preventing spatial information loss via cross-stage skip connections."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Discuss the mechanics of Grad-CAM (calculating gradients of the target class score with respect to feature activation maps), managing class imbalance in medical data with weighted cross-entropy loss, and why skip connections preserve high-frequency spatial boundaries in U-Net."
        }
      ]
    }
  },

  // 5. vae-latent-explorer (Generative AI)
  {
    id: 4,
    index: "05",
    title: "vae-latent-explorer",
    category: "Deep Learning & RecSys",
    categoryFilter: "dl recsys",
    subheading: "GENERATIVE AI & LATENT TOPOLOGY",
    description: "Variational Autoencoder with reparameterization trick and linear KL divergence annealing, keeping all 16/16 latent dimensions active to eliminate posterior collapse.",
    highlight: "Reparameterization trick + KL annealing preventing posterior collapse (16/16 active)",
    visualType: "wave",
    isFlagship: false,
    tags: ["PyTorch", "VAE", "Generative AI", "Latent Space", "Streamlit", "NumPy"],
    repo: "https://github.com/vikram0678/vae-latent-explorer",
    metrics: {
      primary: "16 / 16",
      label: "Active Latent Dims",
      secondary: "0% Collapse",
      sublabel: "KL Annealing Rate"
    },
    caseStudy: {
      lead: "A deep generative model exploring latent manifold topology and solving the notorious posterior collapse failure mode in Variational Autoencoders.",
      tags: ["PyTorch", "Generative AI", "VAE", "KL Divergence", "Reparameterization", "Latent Space"],
      blocks: [
        {
          title: "The engineering problem",
          content: "In standard VAE training, the KL divergence term often dominates early epochs, driving the approximate posterior towards the standard normal prior before the decoder learns meaningful representations. This causes 'posterior collapse', where latent dimensions become dead noise."
        },
        {
          title: "Architecture & data flow",
          content: "Encoder maps input images to mean (μ) and log-variance (log σ²) vectors. The reparameterization trick (z = μ + ε * σ where ε ~ N(0, I)) enables backpropagation through stochastic sampling. A cyclical/linear KL annealing schedule slowly ramps up the KL loss weight over the first 10 epochs.",
          flowSteps: ["Input Image", "Encoder Convolution", "μ & log(σ²) Latent Mapping", "Reparameterization Sampling (z)", "Decoder Reconstruction", "KL Annealing Schedule"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Monitored mutual information per latent dimension; verified that all 16 out of 16 latent dimensions maintained active variance above 0.05, yielding smooth manifold transitions without blurry reconstruction collapse."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Derive the Evidence Lower Bound (ELBO), explain why standard backpropagation fails through stochastic sampling nodes, and demonstrate how KL annealing balances reconstruction loss against prior regularization."
        }
      ]
    }
  },

  // 6. mtl-gradient-surgery (Multi-Task Learning)
  {
    id: 5,
    index: "06",
    title: "mtl-gradient-surgery",
    category: "Deep Learning & RecSys",
    categoryFilter: "dl recsys",
    subheading: "MULTI-TASK GRADIENT SURGERY",
    description: "Projecting conflicting task gradients via PCGrad to prevent destructive negative transfer between joint age regression and gender classification on shared backbones.",
    highlight: "PCGrad projecting conflicting gradients to zero out negative transfer",
    visualType: "shield",
    isFlagship: false,
    tags: ["TensorFlow", "PCGrad", "Multi-Task Learning", "Optimization", "PyTorch"],
    repo: "https://github.com/vikram0678/mtl-gradient-surgery",
    metrics: {
      primary: "+12.4%",
      label: "Joint Task F1 Gain",
      secondary: "0° Conflict",
      sublabel: "Gradient Vector Orthogonalization"
    },
    caseStudy: {
      lead: "An advanced optimization implementation using Projecting Conflicting Gradients (PCGrad) to enable harmonious multi-task learning across competing objectives.",
      tags: ["Multi-Task Learning", "PCGrad", "Gradient Surgery", "Optimization", "TensorFlow"],
      blocks: [
        {
          title: "The engineering problem",
          content: "When training a single deep neural network on multiple tasks simultaneously (e.g. regression vs classification), the gradient vectors of Task A and Task B often point in opposite directions (cosine similarity < 0), causing one task's update to actively degrade the other."
        },
        {
          title: "Architecture & data flow",
          content: "The network shares initial representation layers before branching into task-specific heads. During backpropagation, the PCGrad optimizer intercepts gradient vectors g_i and g_j. If their inner product is negative (g_i · g_j < 0), it projects g_i onto the normal plane of g_j: g_i = g_i - ((g_i · g_j) / ||g_j||²) * g_j.",
          flowSteps: ["Shared Backbone", "Task Loss Calculation", "Backpropagation Gradients", "PCGrad Conflict Detection (cos θ < 0)", "Orthogonal Gradient Projection", "Parameter Optimizer Step"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Evaluated joint age estimation and gender classification. Standard Adam optimizer suffered from 18% performance degradation on age regression compared to single-task training; PCGrad restored performance and produced a +12.4% overall boost in joint metric harmony."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Draw the gradient vector diagram showing conflicting directions, explain the computational overhead of pairwise gradient dot products, and discuss when multi-task learning benefits from hard parameter sharing vs soft adapter routing."
        }
      ]
    }
  },

  // 7. course-catalog-mcp (MCP Server)
  {
    id: 6,
    index: "07",
    title: "course-catalog-mcp",
    category: "Multi-Agent & LLMs",
    categoryFilter: "ai agentic",
    subheading: "MODEL CONTEXT PROTOCOL SERVER",
    description: "Anthropic Model Context Protocol (FastMCP) server exposing university course registries, prerequisite DAG validation via NetworkX, and schedule conflict resolution.",
    highlight: "FastMCP server + NetworkX DAG prerequisite graph validation",
    visualType: "node-map",
    isFlagship: false,
    tags: ["FastMCP", "Claude Protocol", "NetworkX", "Graph Theory", "Python", "JSON-RPC"],
    repo: "https://github.com/vikram0678/course-catalog-mcp",
    metrics: {
      primary: "0 Cycles",
      label: "NetworkX DAG Validation",
      secondary: "FastMCP",
      sublabel: "Native Tool Contract"
    },
    caseStudy: {
      lead: "A standardized Model Context Protocol (MCP) server that empowers LLMs to query academic course catalogs and validate student degree paths against acyclic dependency graphs.",
      tags: ["FastMCP", "Model Context Protocol", "NetworkX", "Graph Theory", "API Design"],
      blocks: [
        {
          title: "The engineering problem",
          content: "LLMs frequently hallucinate prerequisite requirements and advise students to register for advanced courses without satisfying prerequisite trees. Connecting LLMs directly to structured curriculum data requires a standardized, typed tool protocol."
        },
        {
          title: "Architecture & data flow",
          content: "Built on Anthropic's FastMCP specification over stdio and SSE transports. The server models university course structures as a Directed Acyclic Graph (DAG) using NetworkX. When Claude queries prerequisites, the server runs topological sorting and cycle detection before returning verified validation payloads.",
          flowSteps: ["Claude / Host LLM Query", "FastMCP Transport Layer", "Course Registry Lookup", "NetworkX DAG Dependency Check", "Topological Sort & Validation Response"]
        },
        {
          title: "Key engineering decisions",
          content: "Engineered strict Pydantic schemas for MCP tool arguments. NetworkX detects circular prerequisites and validates semester credit limit boundaries deterministically before returning to the model."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain the MCP specification architecture (resources, tools, prompts), how client-server JSON-RPC messaging works over stdio, and how graph algorithms enforce constraints that LLMs cannot guarantee on their own."
        }
      ]
    }
  },

  // 8. bert-sentiment-mlops (NLP + MLOps)
  {
    id: 7,
    index: "08",
    title: "bert-sentiment-mlops",
    category: "Backend & MLOps",
    categoryFilter: "backend mlops",
    subheading: "TRANSFORMER FINE-TUNING & MLOPS",
    description: "DistilBERT sentiment classifier fine-tuned with 8-step gradient accumulation for 16GB GPU memory constraints, Dockerized FastAPI serving, and CI/CD validation.",
    highlight: "DistilBERT fine-tuning + 8-step gradient accumulation for low VRAM",
    visualType: "shield",
    isFlagship: false,
    tags: ["DistilBERT", "PyTorch", "HuggingFace", "FastAPI", "Docker", "MLOps"],
    repo: "https://github.com/vikram0678/bert-sentiment-mlops",
    metrics: {
      primary: "91.8%",
      label: "Test Accuracy",
      secondary: "8x Step",
      sublabel: "Gradient Accumulation"
    },
    caseStudy: {
      lead: "An end-to-end MLOps pipeline for fine-tuning transformer models on constrained hardware and containerizing the inference API for production deployment.",
      tags: ["DistilBERT", "HuggingFace", "PyTorch", "MLOps", "Docker", "Gradient Accumulation"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Fine-tuning transformer models like DistilBERT with realistic batch sizes (e.g. 64) triggers Out-Of-Memory (OOM) exceptions on consumer GPUs. Productionizing the model requires reproducible containerized serving with sub-50ms latency."
        },
        {
          title: "Architecture & data flow",
          content: "DistilBERT was fine-tuned using Hugging Face Transformers and PyTorch with 8-step gradient accumulation (simulating a batch size of 64 using micro-batches of 8). The fine-tuned weights were exported, verified with pytest, packaged into a Docker container, and served via a FastAPI REST endpoint.",
          flowSteps: ["Raw Text Corpus", "Tokenizer Pipeline", "PyTorch Micro-Batch Forward", "8-Step Gradient Accumulation", "Model Weight Export", "Dockerized FastAPI Service"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Achieved 91.8% accuracy on sentiment classification while reducing VRAM consumption by 72% via gradient accumulation. Container image optimized via multi-stage Docker build to under 1.2GB."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain the mathematical equivalence between gradient accumulation and large batch sizes, how learning rates should scale with effective batch size, and how to optimize container cold starts for PyTorch inference."
        }
      ]
    }
  },

  // 9. snapdetect (Computer Vision)
  {
    id: 8,
    index: "09",
    title: "snapdetect",
    category: "Computer Vision",
    categoryFilter: "cv",
    subheading: "REAL-TIME EDGE OBJECT DETECTION",
    description: "Real-time YOLOv8 object detection web platform with bounding box confidence thresholding, webcam streaming support, and OpenCV post-processing.",
    highlight: "YOLOv8 real-time inference with OpenCV non-maximum suppression",
    visualType: "node-map",
    isFlagship: false,
    tags: ["YOLOv8", "OpenCV", "FastAPI", "Computer Vision", "WebSockets", "Python"],
    repo: "https://github.com/vikram0678/snapdetect",
    metrics: {
      primary: "30+ FPS",
      label: "Detection Throughput",
      secondary: "80 Classes",
      sublabel: "COCO Real-Time Inference"
    },
    caseStudy: {
      lead: "A low-latency computer vision web application delivering real-time multi-class object detection and spatial tracking over video streams.",
      tags: ["YOLOv8", "OpenCV", "Computer Vision", "Real-Time", "Object Detection"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Streaming video frames to an inference backend often creates transmission bottlenecks, frame drops, and erratic bounding box flicker if post-processing and network synchronization are not tuned."
        },
        {
          title: "Architecture & data flow",
          content: "Client streams video frames through a WebSocket or optimized REST chunk handler. FastAPI passes NumPy frame arrays to an ONNX/PyTorch YOLOv8 runtime. OpenCV executes non-maximum suppression (NMS) and overlays high-contrast labels and bounding boxes before returning the annotated frame buffer.",
          flowSteps: ["Video Frame Input", "OpenCV Matrix Ingestion", "YOLOv8 Feature Pyramid Inference", "Non-Maximum Suppression (NMS)", "Annotated Frame Stream"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Sustained 30+ frames per second with dynamic confidence thresholding (0.25 to 0.90) and IoU filtering to prevent false positive bounding box ghosting."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain Non-Maximum Suppression (NMS), the difference between single-stage detectors (YOLO) and two-stage detectors (Faster R-CNN), and techniques for reducing frame latency in browser-to-backend computer vision pipelines."
        }
      ]
    }
  },

  // 10. movie-rec-engine (ML + RecSys)
  {
    id: 9,
    index: "10",
    title: "movie-rec-engine",
    category: "Deep Learning & RecSys",
    categoryFilter: "dl recsys",
    subheading: "COLLABORATIVE FILTERING BENCHMARK",
    description: "4-algorithm recommender comparing SVD matrix factorization, Item-based CF, User-based CF, and TF-IDF content filtering with precision-recall curve analysis.",
    highlight: "SVD Matrix Factorization vs Item/User CF (0.9352 RMSE)",
    visualType: "wave",
    isFlagship: false,
    tags: ["Python", "Surprise", "Scikit-learn", "SVD", "Collaborative Filtering", "Pandas"],
    repo: "https://github.com/vikram0678/movie-rec-engine",
    metrics: {
      primary: "0.9352",
      label: "SVD Matrix RMSE",
      secondary: "4 Paradigms",
      sublabel: "Algorithmic Comparison"
    },
    caseStudy: {
      lead: "An empirical benchmarking suite comparing collaborative, matrix factorization, and content-based recommendation algorithms on MovieLens data.",
      tags: ["RecSys", "SVD", "Collaborative Filtering", "Surprise", "Scikit-learn"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Recommender systems must balance computational complexity against prediction accuracy. Memory-based methods scale poorly with user count O(U²), while latent factor models require careful hyperparameter tuning to avoid overfitting sparse rating matrices."
        },
        {
          title: "Architecture & data flow",
          content: "Structured comparison across 4 algorithmic paradigms: User-based collaborative filtering (cosine similarity), Item-based CF (Pearson correlation), SVD matrix factorization (gradient descent on singular values), and TF-IDF genre content filtering. Evaluated across 5-fold cross-validation.",
          flowSteps: ["User Interaction Matrix", "Sparse Matrix Compression", "SVD Latent Decomposition / CF Nearest Neighbors", "Cross-Validation Evaluation", "Top-N Ranked Recommendations"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "SVD achieved the lowest prediction error with an RMSE of 0.9352 on MovieLens 100K, demonstrating superior handling of sparse rating matrices compared to raw nearest-neighbor collaborative filtering."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain SVD latent factors, the mathematical formulation of regularized squared error loss, memory-based vs model-based trade-offs, and how to mitigate user rating bias via baseline estimates."
        }
      ]
    }
  },

  // 11. rag-document-qa-api (RAG + LLM)
  {
    id: 10,
    index: "11",
    title: "rag-document-qa-api",
    category: "Multi-Agent & LLMs",
    categoryFilter: "ai agentic",
    subheading: "GROUNDED SEMANTIC RETRIEVAL",
    description: "Production RAG pipeline with document chunking, all-MiniLM-L6-v2 embeddings, ChromaDB vector storage, and hallucination-resistant cited question answering.",
    highlight: "ChromaDB vector indexing + SentenceTransformers citation grounding",
    visualType: "node-map",
    isFlagship: false,
    tags: ["ChromaDB", "SentenceTransformers", "FastAPI", "LangChain", "RAG", "Python"],
    repo: "https://github.com/vikram0678/rag-document-qa-api",
    metrics: {
      primary: "< 85ms",
      label: "Top-K Retrieval Latency",
      secondary: "100%",
      sublabel: "Source Grounding & Citations"
    },
    caseStudy: {
      lead: "A production document question-answering API featuring recursive chunking, dense vector retrieval, and strictly grounded response generation.",
      tags: ["RAG", "ChromaDB", "SentenceTransformers", "FastAPI", "Information Retrieval"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Enterprises cannot deploy LLMs that answer queries from memory without source attribution. Outdated facts, hallucinations, and inability to ingest dynamic enterprise documents require a dependable Retrieval-Augmented Generation pipeline."
        },
        {
          title: "Architecture & data flow",
          content: "Uploaded documents are parsed and recursively chunked with overlap to preserve semantic context boundaries. Chunks are embedded via SentenceTransformers (all-MiniLM-L6-v2) and indexed into ChromaDB. Inbound queries are embedded into the same vector space, top-k chunks are retrieved via cosine similarity, and an LLM synthesizes an answer with direct chunk citations.",
          flowSteps: ["Document Upload", "Recursive Chunking & Overlap", "Dense Vector Embedding", "ChromaDB Indexing", "Top-K Similarity Retrieval", "Grounded Response Generation"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Engineered strict system prompts forbidding answers outside the retrieved context; achieved sub-85ms top-k retrieval latency with 100% citation traceability back to original document line numbers."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain chunk size vs overlap trade-offs, why dense retrieval outperforms keyword search for semantic paraphrases, and how to implement re-ranking (cross-encoders) for high-precision enterprise RAG."
        }
      ]
    }
  },

  // 12. fastapi-llm-service (LLM Serving)
  {
    id: 11,
    index: "12",
    title: "fastapi-llm-service",
    category: "Backend & MLOps",
    categoryFilter: "backend mlops",
    subheading: "CONCURRENT INFERENCE SERVING",
    description: "Production LLM serving architecture featuring thread-safe model lazy loading, token streaming, API key authentication, and run_in_executor CPU isolation.",
    highlight: "run_in_executor CPU thread offload to prevent asyncio event loop stalling",
    visualType: "shield",
    isFlagship: false,
    tags: ["FastAPI", "HuggingFace", "AsyncIO", "Token Streaming", "Docker", "Python"],
    repo: "https://github.com/vikram0678/fastapi-llm-service",
    metrics: {
      primary: "0 Blocking",
      label: "Event Loop Freezes",
      secondary: "run_in_executor",
      sublabel: "CPU Thread Offload"
    },
    caseStudy: {
      lead: "An asynchronous inference service designed to serve heavy transformer forward passes without starving concurrent HTTP health checks or auth requests.",
      tags: ["FastAPI", "LLM Serving", "AsyncIO", "Concurrency", "HuggingFace"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Running synchronous neural network forward passes directly inside an asynchronous FastAPI endpoint blocks the single-threaded Python event loop, causing all concurrent requests, WebSockets, and health checks to stall completely until inference finishes."
        },
        {
          title: "Architecture & data flow",
          content: "The service wraps model token generation inside `loop.run_in_executor()` with a dedicated ThreadPoolExecutor. Incoming HTTP streaming connections receive tokens as Server-Sent Events (SSE) as they emerge from the Hugging Face TextIteratorStreamer, while the async event loop stays completely responsive.",
          flowSteps: ["HTTP Request Intake", "API Key Auth Middleware", "Async Event Loop Handoff", "ThreadPoolExecutor Offload", "HuggingFace Streamer", "SSE Token Stream"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Eliminated event loop blocking, enabling continuous 200 OK responses to Prometheus health probes even while multiple heavy generative inference tasks run concurrently on CPU."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain the Python Global Interpreter Lock (GIL) and CPU-bound vs I/O-bound tasks in AsyncIO, how `run_in_executor` protects the event loop, and how Server-Sent Events (SSE) enable low-latency token streaming."
        }
      ]
    }
  },

  // 13. ml-inference-api (ML Serving)
  {
    id: 12,
    index: "13",
    title: "ml-inference-api",
    category: "Backend & MLOps",
    categoryFilter: "backend mlops",
    subheading: "ENTERPRISE ML PREDICTION RUNTIME",
    description: "Enterprise-grade model serving using FastAPI lifespan context handlers, strict Pydantic payload validation, structured JSON logging, and 10 pytest regression suites.",
    highlight: "Lifespan async model lifecycle + Pydantic v2 strict schema enforcement",
    visualType: "shield",
    isFlagship: false,
    tags: ["FastAPI", "Scikit-learn", "Pydantic v2", "Pytest", "Docker", "Logging"],
    repo: "https://github.com/vikram0678/ml-inference-api",
    metrics: {
      primary: "10 / 10",
      label: "Unit Tests Passing",
      secondary: "100%",
      sublabel: "Payload Schema Validation"
    },
    caseStudy: {
      lead: "A battle-tested production template for serving machine learning models with strict input contracts, structured logging, and robust lifecycle management.",
      tags: ["FastAPI", "Production ML", "Pydantic", "Pytest", "Docker", "MLOps"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Ad-hoc ML scripts often load model weights on every request or use deprecated global state patterns, fail without structured error payloads when bad input arrives, and lack automated regression tests for edge cases."
        },
        {
          title: "Architecture & data flow",
          content: "Utilizes FastAPI lifespan async context managers to load model artifacts into memory once at startup and cleanly release them at shutdown. Pydantic v2 models validate incoming feature vectors (ranges, types, missing fields). Structured JSON logs emit latency telemetry for Datadog/CloudWatch ingestion.",
          flowSteps: ["Application Startup (Lifespan)", "Model Artifact In-Memory Load", "Pydantic Schema Validation", "Model Inference Execution", "Structured JSON Log Output"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Includes a comprehensive test suite of 10 automated pytest cases verifying healthy predictions, 422 Unprocessable Entity responses for invalid types, boundary condition checks, and health endpoints."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain FastAPI's lifespan protocol vs deprecated `@app.on_event('startup')`, how Pydantic v2 improves validation speed via Rust internals, and how to structure production test fixtures for ML endpoints."
        }
      ]
    }
  },

  // 14. climate-debate-ai (Multi-Agent + RAG)
  {
    id: 13,
    index: "14",
    title: "climate-debate-ai",
    category: "Multi-Agent & LLMs",
    categoryFilter: "ai agentic",
    subheading: "MULTI-AGENT ADVERSARIAL FORUM",
    description: "Tri-agent dialectical system: Environmentalist vs Industrialist moderated by an impartial Judge agent, powered by local Ollama Llama 3 with ChromaDB policy RAG grounding.",
    highlight: "3-agent adversarial debate with local Llama 3 & ChromaDB policy retrieval",
    visualType: "wave",
    isFlagship: false,
    tags: ["Ollama", "Llama 3", "Multi-Agent", "ChromaDB", "Prompt Engineering", "Python"],
    repo: "https://github.com/vikram0678/climate-debate-ai",
    metrics: {
      primary: "3 Agents",
      label: "Dialectical Consensus",
      secondary: "0 Hallucination",
      sublabel: "Grounded in Policy PDFs"
    },
    caseStudy: {
      lead: "An adversarial multi-agent debate framework where opposing perspectives clash under strict moderating guardrails to reach balanced policy consensus.",
      tags: ["Multi-Agent", "Ollama", "Llama 3", "ChromaDB", "Debate", "Prompt Engineering"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Single-agent LLMs are susceptible to sycophancy or localized bias when generating complex policy recommendations. Unsupervised multi-agent discussions quickly degrade into repetitive loops without structural turn-taking and fact grounding."
        },
        {
          title: "Architecture & data flow",
          content: "Three distinct agent personas: Environmentalist (prioritizing ecological sustainability), Industrialist (prioritizing economic growth and jobs), and Judge (scoring logical validity and factual grounding). Each turn queries a local ChromaDB instance storing real-world IPCC and regulatory reports before formulating arguments.",
          flowSteps: ["Topic Injection", "Policy PDF Vector Retrieval", "Agent 1: Opening Argument", "Agent 2: Rebuttal & Counter-Evidence", "Judge Agent: Dialectical Synthesis"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Runs completely locally on Ollama (Llama 3 8B) with zero external API fees. Grounding arguments in retrieved ChromaDB chunks reduced unsubstantiated factual claims to zero across evaluated debate sessions."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Discuss prompt isolation between agent personas, managing conversational state across multiple rounds, and how local LLM serving with Ollama compares to hosted proprietary APIs."
        }
      ]
    }
  },

  // 15. trade-negotiation-agents (Multi-Agent Simulator)
  {
    id: 14,
    index: "15",
    title: "trade-negotiation-agents",
    category: "Multi-Agent & LLMs",
    categoryFilter: "ai agentic",
    subheading: "GAME-THEORETIC AGENT DYNAMICS",
    description: "Bilateral AI negotiation simulator (USA vs China) running multi-round economic concessions, compromise scoring algorithms, and dynamic stance shifts.",
    highlight: "Bilateral trade concession scoring with dynamic economic stance adjustments",
    visualType: "wave",
    isFlagship: false,
    tags: ["Multi-Agent", "Game Theory", "LangChain", "Python", "Streamlit"],
    repo: "https://github.com/vikram0678/trade-negotiation-agents",
    metrics: {
      primary: "Multi-Round",
      label: "Concession Equilibrium",
      secondary: "Dynamic",
      sublabel: "Stance Evaluation"
    },
    caseStudy: {
      lead: "A game-theoretic multi-agent simulation exploring automated economic diplomacy, concession thresholds, and treaty convergence.",
      tags: ["Multi-Agent", "Game Theory", "Simulation", "LangChain", "Streamlit"],
      blocks: [
        {
          title: "The engineering problem",
          content: "Simulating strategic negotiations requires agents to maintain hidden utility functions, evaluate trade-offs dynamically, and adjust their willingness to concede based on the opponent's previous moves without violating national redlines."
        },
        {
          title: "Architecture & data flow",
          content: "Models two negotiating delegations with opposing priority matrices (e.g. tariffs, intellectual property, agricultural quotas). Each round, an agent analyzes the opponent's proposal, computes a concession score, adjusts its posture (firm vs cooperative), and issues a counter-offer until either treaty convergence or deadline expiry.",
          flowSteps: ["Negotiation Mandate", "Agent A: Initial Offer", "Agent B: Utility Evaluation & Counter", "Compromise Scoring Metric", "Treaty Convergence Check"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Engineered an automated compromise scoring heuristic based on economic concessions that measures semantic distance to mutual consensus, visualizing convergence curves in real time."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain how to model non-zero-sum game dynamics in multi-agent systems, evaluate agreement quality, and enforce bounded negotiation horizons to prevent deadlock."
        }
      ]
    }
  },

  // 16. VIGIL-FLOOD (Real-Time IoT & Telemetry Failover)
  {
    id: 15,
    index: "02",
    title: "VIGIL-FLOOD",
    category: "Backend & Distributed Systems",
    categoryFilter: "backend mlops",
    subheading: "REAL-TIME IOT TELEMETRY & FAILOVER",
    description: "Real-time flood monitoring platform using Python and WebSockets, streaming live river water levels, rainfall, and sensor telemetry to public emergency dashboards with zero delay and automated satellite failover.",
    highlight: "Sub-second WebSocket sensor streaming with automated satellite failover",
    visualType: "shield",
    isFlagship: true,
    tags: ["Python", "WebSockets", "IoT Telemetry", "Satellite Failover", "FastAPI", "AsyncIO"],
    repo: "https://github.com/vikram0678/vigil-flood",
    liveUrl: "https://vigil-flood.vercel.app",
    metrics: {
      primary: "0ms Delay",
      label: "Live WebSocket Stream",
      secondary: "100%",
      sublabel: "Sensor Failover Uptime"
    },
    caseStudy: {
      lead: "A mission-critical environmental monitoring system streaming real-time IoT sensor telemetry with automated hardware failover to satellite feeds during network disruptions.",
      tags: ["Python", "WebSockets", "IoT", "Failover", "AsyncIO", "FastAPI"],
      media: {
        type: "video",
        youtubeUrl: "",
        mp4Url: "",
        gifUrl: "",
        title: "VIGIL-FLOOD Real-Time Mission Telemetry & 3D Mountain Twin Simulation",
        badge: "Live Telemetry Feed (1080p · 60 FPS)",
        caption: "Simulated multi-source Doppler radar ingest and autonomous satellite failover."
      },
      threeTiers: {
        heading: "System Architecture (3 Synchronized Tiers)",
        subtitle: "VIGIL-FLOOD operates across three synchronized, resilient tiers:",
        tiers: [
          {
            name: "TIER 1: MULTI-SOURCE INGESTION (<500ms)",
            badge: "Ingestion Gateway",
            nodes: [
              "IMD Doppler Radar",
              "NASA GPM IMERG",
              "Copernicus 30m DEM",
              "ISRO Bhuvan",
              "CWC Hydrology Telemetry",
              "IoT River Gauges",
              "Piezometer Soil Moisture"
            ]
          },
          {
            name: "TIER 2: DUAL-HAZARD AI & HYDROLOGIC PHYSICS CORE",
            badge: "Physics & Neural Core",
            nodes: [
              "1D Kinematic Wavefront (Channel Hydrodynamics)",
              "Infinite Slope Factor of Safety (Soil Shear)",
              "PyTorch Bi-LSTM Deep Learning",
              "XGBoost & LightGBM Ensemble (280k records)",
              "River Cascade Engine (Multi-Basin Hydrograph)",
              "TreeSHAP Explainable AI"
            ]
          },
          {
            name: "TIER 3: TACTICAL DECISION SUPPORT & LAST-MILE BROADCAST",
            badge: "Edge Broadcast & UI",
            nodes: [
              "3D Mountain Twin (MapLibre + Three.js)",
              "Tactical Dossier Command Center",
              "Uphill Safe Shelter Router",
              "What-If Cloudburst Simulation Sandbox",
              "NDMA CAP-SACHET Standard XML Alerts",
              "LoRaWAN Offline Solar Edge Sirens"
            ]
          }
        ]
      },
      blocks: [
        {
          title: "The engineering problem",
          content: "Extreme weather conditions frequently knock out local cell towers and damage physical IoT river sensors exactly when emergency alerts are needed most. The system required zero-delay live streaming to dashboards, paired with autonomous fault detection that reroutes to satellite telemetry without manual intervention."
        },
        {
          title: "Architecture & data flow",
          content: "River sensors transmit hydrostatic pressure and rainfall packets over WebSocket connections. An ingestion router computes rolling moving-average water levels and triggers early warnings. If sensor heartbeat pings drop below threshold, the ingestion pipeline immediately triggers satellite telemetry failover so public dashboards maintain uninterrupted situational awareness.",
          flowSteps: ["IoT Sensor Readings", "WebSocket Gateway", "Threshold Anomaly Detector", "Dashboard Stream Dispatch", "Automated Satellite Failover"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Built asynchronous event loops using Python AsyncIO and FastAPI WebSockets capable of dispatching telemetry to thousands of concurrent client connections with 0ms buffering delay. Verified 100% failover resilience in simulated physical sensor disconnections."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Explain WebSocket backpressure management, designing heartbeats and dead-man switches for IoT telemetry, and building graceful failover logic between disparate physical and satellite data formats."
        }
      ]
    }
  },

  // 17. Pydantic-Recovery-Router (AI Gateway & Guardrails)
  {
    id: 16,
    index: "03",
    title: "Pydantic-Recovery-Router",
    category: "AI Gateways & Schema Guardrails",
    categoryFilter: "ai agentic",
    subheading: "SELF-HEALING API VALIDATION GATEWAY",
    description: "API validation gateway that intercepts unstructured AI and third-party outputs, validating them against strict Pydantic schemas before saving them into downstream databases with a 98% error reduction self-healing loop.",
    highlight: "Automated self-healing retry loop reducing hallucination failures by 98%",
    visualType: "node-map",
    isFlagship: true,
    tags: ["Pydantic v2", "FastAPI", "Dynamic Retries", "Self-Healing", "Schema Gate", "LLMOps"],
    repo: "https://github.com/vikram0678/pydantic-recovery-router",
    liveUrl: "",
    metrics: {
      primary: "98%",
      label: "Failure & Hallucination Reduction",
      secondary: "< 25ms",
      sublabel: "Validation Overhead"
    },
    caseStudy: {
      lead: "A self-healing API gateway intercepting probabilistic LLM outputs and schema non-determinism, enforcing strict type contracts with automated reflection retry loops.",
      tags: ["Pydantic v2", "FastAPI", "LLMOps", "Error-Recovery", "Schema-Validation"],
      media: {
        type: "video",
        youtubeUrl: "",
        mp4Url: "",
        gifUrl: "",
        title: "Pydantic-Recovery-Router Self-Healing Schema Validation Trace",
        badge: "Live Telemetry Feed (1080p · 60 FPS)",
        caption: "Real-time AST schema interception and automated reflection feedback retry loop."
      },
      threeTiers: {
        heading: "System Architecture (3 Synchronized Tiers)",
        subtitle: "Pydantic-Recovery-Router enforces reliability across three fault-isolated layers:",
        tiers: [
          {
            name: "TIER 1: UNSTRUCTURED AI INGESTION (<20ms)",
            badge: "API Interceptor",
            nodes: [
              "Upstream LLM Stream",
              "Reverse Proxy Gateway",
              "Payload Buffer & Chunk Assembler",
              "Malformed JSON Syntax Trap"
            ]
          },
          {
            name: "TIER 2: PYDANTIC V2 COMPILED VALIDATION CORE",
            badge: "Rust Type Engine",
            nodes: [
              "Rust Compiled Core Validator",
              "Field Boundary & Regex Engine",
              "Dynamic Type Coercion Gate",
              "AST Error Matrix & Diff Extractor"
            ]
          },
          {
            name: "TIER 3: SELF-HEALING REFLECTION RETRIES & STORAGE",
            badge: "Autonomous Healing",
            nodes: [
              "Error Reflection Prompt Compiler",
              "Dynamic Micro-Retry Feedback Loop",
              "Downstream Clean PostgreSQL Sink",
              "98% Error Reduction Verification"
            ]
          }
        ]
      },
      blocks: [
        {
          title: "The engineering problem",
          content: "Deploying generative AI into production systems causes unpredictable runtime crashes: models drop required JSON keys, hallucinate data types, or violate database constraints. Standard try/catch blocks either drop the request or serve 500 errors to end users."
        },
        {
          title: "Architecture & data flow",
          content: "Inbound AI and third-party JSON payloads are intercepted by the validation gateway. Pydantic v2 validates types, regex patterns, and nested field constraints in compiled Rust. Upon validation failure, an automated reflection prompt is generated with exact validation error diffs, executing a micro-retry loop that guides the model to self-heal the payload before database insertion.",
          flowSteps: ["Raw AI / API Ingestion", "Pydantic Schema Interceptor", "AST Validation Gate", "Dynamic Feedback Retry Loop", "PostgreSQL Persistence"]
        },
        {
          title: "Key engineering decisions & metrics",
          content: "Achieved a 98% reduction in production serialization failures and prevented malformed records from contaminating downstream analytics tables, with under 25ms validation overhead."
        },
        {
          title: "What to demonstrate in an interview",
          content: "Discuss Pydantic v2 Rust core performance improvements, how to construct minimal feedback prompts that guide LLM error correction without context blowup, and setting bounded retry budgets."
        }
      ]
    }
  }
];

export const architectureDescriptions = {
  // Common / Shared steps
  "Client Stream": "Inbound conversational messages or request payloads sent over HTTP or WebSockets.",
  "FastAPI Gateway": "High-throughput asynchronous ASGI entrypoint handling validation, auth, and routing.",
  "Celery / Redis Queue": "Decoupled distributed task broker buffering jobs to protect the application from burst loads.",
  "spaCy NLP & Embeddings": "Extracts named entities (NER), sentiment, and generates dense vector representations.",
  "Qdrant + PostgreSQL": "Complementary persistence: Qdrant handles sub-50ms cosine similarity while PostgreSQL maintains relational audit records.",

  // lit-review-agents
  "Research Query": "Natural language academic investigation prompt defining research criteria and scope.",
  "SearchAgent (arXiv/Scholar)": "Queries arXiv and Semantic Scholar APIs with rate-limited exponential backoff.",
  "FilterAgent (Citation Screen)": "Applies heuristic citation count filters and relevance score thresholds to prune candidate papers.",
  "SynthesizerAgent (Drafting)": "Synthesizes key methodology, outcomes, and research limitations into structured markdown sections.",
  "CritiqueAgent & Reflection": "Audits synthesized text against retrieved paper abstracts to flag hallucinated claims.",
  "Redis State Checkpoint": "Serializes the complete LangGraph execution graph to Redis so workflows can resume across process restarts.",

  // TwoTowerMovieRec
  "User Request": "Inbound recommendation query carrying user ID, recent interactions, and context.",
  "History Volume Counter": "Evaluates user rating density to determine whether the request belongs to cold-start or warm tiers.",
  "Hybrid Route Classifier": "Directs requests to Two-Tower neural model (≥10 ratings), content similarity (1-9), or popularity baseline (0).",
  "Two-Tower Dot Product / Content Fallback": "Computes cosine dot product between user vector and pre-indexed item tower embeddings.",
  "FAISS Top-K Candidate Generation": "Executes accelerated vector nearest neighbor search to return top-k movie recommendations in <15ms.",

  // cortex-scan
  "Clinical DICOM / Image": "Chest X-ray or brain MRI radiologic imaging scan normalized for deep learning ingestion.",
  "Preprocessing & Normalization": "Resizing, histogram equalization, and channel standardization for model input.",
  "ResNet50 Feature Extractor": "Deep residual convolutional layers extracting hierarchical visual pathology features.",
  "Grad-CAM Gradient Backpropagation": "Computes gradients of target pathology class with respect to final conv layer feature maps.",
  "Saliency Overlay & U-Net Mask": "Generates clinical visual heatmaps and pixel-wise tumor segmentation masks (Dice 1.0).",

  // vae-latent-explorer
  "Input Image": "Original 28x28 grayscale image passed into the convolutional encoder.",
  "Encoder Convolution": "Strided convolutional layers projecting visual features into lower-dimensional representation.",
  "μ & log(σ²) Latent Mapping": "Fully connected layers outputting parameters of the approximate Gaussian posterior distribution.",
  "Reparameterization Sampling (z)": "Samples latent vector z = μ + ε * σ enabling backpropagation through stochastic nodes.",
  "Decoder Reconstruction": "Transposed convolutional layers reconstructing the image from sampled latent vector z.",
  "KL Annealing Schedule": "Linearly scales the KL divergence regularization weight over early epochs to prevent posterior collapse.",

  // mtl-gradient-surgery
  "Shared Backbone": "Initial neural network representation layers shared between joint learning tasks.",
  "Task Loss Calculation": "Computes individual task losses (e.g. cross-entropy for classification, MSE for regression).",
  "Backpropagation Gradients": "Computes gradient vectors for each distinct task with respect to shared model parameters.",
  "PCGrad Conflict Detection (cos θ < 0)": "Calculates cosine similarity; flags task pairs whose gradient directions conflict negatively.",
  "Orthogonal Gradient Projection": "Projects conflicting gradient vectors onto the normal plane of one another to eliminate negative transfer.",
  "Parameter Optimizer Step": "Updates shared network weights using harmonized, non-conflicting gradient vectors.",

  // course-catalog-mcp
  "Claude / Host LLM Query": "LLM client request sent using the Model Context Protocol (MCP) JSON-RPC specification.",
  "FastMCP Transport Layer": "Handles stdio or SSE communication adhering to Anthropic's MCP tool-calling standard.",
  "Course Registry Lookup": "Fetches course descriptions, units, and declared prerequisite constraints.",
  "NetworkX DAG Dependency Check": "Validates course dependencies against a Directed Acyclic Graph structure.",
  "Topological Sort & Validation Response": "Executes topological sort to verify degree path feasibility and returns clean schema results.",

  // bert-sentiment-mlops
  "Raw Text Corpus": "Customer feedback and review text to be evaluated for sentiment polarity.",
  "Tokenizer Pipeline": "DistilBERT WordPiece tokenizer generating input IDs, attention masks, and token type IDs.",
  "PyTorch Micro-Batch Forward": "Processes small micro-batches of 8 samples to strictly prevent GPU out-of-memory errors.",
  "8-Step Gradient Accumulation": "Accumulates gradients across 8 micro-batches before triggering optimizer step, simulating batch size of 64.",
  "Model Weight Export": "Serializes validated fine-tuned PyTorch weights into optimized inference formats.",
  "Dockerized FastAPI Service": "Containerized REST API exposing low-latency inference endpoints in isolated environments.",

  // snapdetect
  "Video Frame Input": "Live camera frame or video chunk delivered via WebSocket or HTTP stream.",
  "OpenCV Matrix Ingestion": "Decodes raw image bytes into BGR NumPy matrices for tensor conversion.",
  "YOLOv8 Feature Pyramid Inference": "Single-stage object detection passing image through CSPDarknet backbone and PANet neck.",
  "Non-Maximum Suppression (NMS)": "Filters overlapping candidate bounding boxes based on Intersection over Union (IoU) thresholds.",
  "Annotated Frame Stream": "Renders bounding boxes, class labels, and confidence tags onto output video buffer at 30+ FPS.",

  // movie-rec-engine
  "User Interaction Matrix": "Sparse matrix of user ratings across movie catalog items.",
  "Sparse Matrix Compression": "Converts rating interactions into compressed sparse column (CSC) format.",
  "SVD Latent Decomposition / CF Nearest Neighbors": "Decomposes interaction matrix into orthogonal user and item latent matrices (RMSE 0.9352).",
  "Cross-Validation Evaluation": "5-fold cross-validation measuring RMSE and Mean Absolute Error across test splits.",
  "Top-N Ranked Recommendations": "Generates sorted ranked list of highest predicted ratings for target user.",

  // rag-document-qa-api
  "Document Upload": "Inbound PDF, markdown, or text document submitted for knowledge base ingestion.",
  "Recursive Chunking & Overlap": "Splits documents into 500-token chunks with 50-token overlap to maintain context continuity.",
  "Dense Vector Embedding": "SentenceTransformers (all-MiniLM-L6-v2) encodes text chunks into 384-dimensional vector space.",
  "ChromaDB Indexing": "Persists embeddings into ChromaDB with HNSW index for sub-85ms similarity lookups.",
  "Top-K Similarity Retrieval": "Queries ChromaDB with user question vector to retrieve top-k most relevant source chunks.",
  "Grounded Response Generation": "Synthesizes final answer with strict system prompts enforcing citation of retrieved chunks.",

  // fastapi-llm-service
  "HTTP Request Intake": "Inbound generation request with prompt, max tokens, and temperature parameters.",
  "API Key Auth Middleware": "Validates request bearer token before allowing access to inference resources.",
  "Async Event Loop Handoff": "FastAPI async handler accepts request without blocking other event loop tasks.",
  "ThreadPoolExecutor Offload": "Dispatches synchronous Hugging Face model forward pass to dedicated worker thread via run_in_executor.",
  "HuggingFace Streamer": "TextIteratorStreamer collects generated tokens on worker thread without buffering.",
  "SSE Token Stream": "Yields tokens to client in real time using Server-Sent Events (SSE) with zero event loop latency.",

  // ml-inference-api
  "Application Startup (Lifespan)": "FastAPI async lifespan context manager loads trained scikit-learn model into memory once.",
  "Model Artifact In-Memory Load": "Deserializes serialized pickle/joblib model artifact into memory.",
  "Pydantic Schema Validation": "Pydantic v2 validates incoming feature fields, datatypes, and numerical ranges.",
  "Model Inference Execution": "Executes model.predict() on validated NumPy feature matrix.",
  "Structured JSON Log Output": "Emits structured JSON execution log with request ID, latency, and prediction class for monitoring.",

  // climate-debate-ai
  "Topic Injection": "Debate proposition (e.g. carbon taxation vs industrial subsidies) set by user.",
  "Policy PDF Vector Retrieval": "Queries ChromaDB vector collection holding official IPCC and environmental regulatory reports.",
  "Agent 1: Opening Argument": "Environmentalist agent presents initial claim supported by retrieved scientific citations.",
  "Agent 2: Rebuttal & Counter-Evidence": "Industrialist agent counters with economic impact data retrieved from trade policy documents.",
  "Judge Agent: Dialectical Synthesis": "Impartial judge evaluates logical coherence, adherence to evidence, and declares consensus resolution.",

  // trade-negotiation-agents
  "Negotiation Mandate": "Initial treaty framework specifying negotiable tariff bands and quota limits.",
  "Agent A: Initial Offer": "USA delegation agent submits opening trade terms based on domestic priority weights.",
  "Agent B: Utility Evaluation & Counter": "China delegation agent calculates utility deficit and formulates counter-concession proposal.",
  "Compromise Scoring Metric": "Calculates mathematical distance between delegation offers to gauge convergence velocity.",
  "Treaty Convergence Check": "Determines whether compromise score meets ratification threshold or triggers next round."
};

export const experience = [
  {
    role: "Data & Backend Engineering Intern",
    company: "Andhra Pradesh State Council of Higher Education (APSCHE)",
    period: "May 2026 — Jun 2026",
    location: "Remote · India",
    highlights: [
      "Built the data-ingestion backend for an AI diagnostic and learning platform using Supabase PostgreSQL, writing indexed SQL queries that brought record retrieval latency below 50 ms.",
      "Implemented an automated four-tier LLM data-transformation pipeline to handle messy user input and schema inconsistencies, achieving 94.2% classification accuracy across tested edge cases."
    ],
    tech: ["Supabase", "PostgreSQL", "Python", "SQL Indexing", "LLM Pipelines", "Data Ingestion"]
  }
];

export const engineeringPrinciples = [
  {
    num: "01 / RELIABILITY",
    title: "Design for failure",
    description: "Assume upstream data, model outputs, and external services can fail. Build validation and recovery into the workflow."
  },
  {
    num: "02 / CLARITY",
    title: "Make complexity observable",
    description: "Keep system boundaries explicit, make data flow understandable, and make failures diagnosable."
  },
  {
    num: "03 / EXECUTION",
    title: "Ship useful systems",
    description: "Prefer practical engineering decisions that improve latency, maintainability, and the experience of the people using the system."
  }
];

export const education = [
  {
    degree: "Bachelor of Technology · Computer Science & Engineering",
    institution: "Aditya College of Engineering and Technology",
    location: "Surampalem, Andhra Pradesh, India",
    period: "2024 — 2027 · Expected Graduation",
    gpa: "GPA · 8.09 / 10"
  },
  {
    degree: "Diploma · Computer Engineering",
    institution: "Sri Venkateshwara Government Polytechnic",
    location: "Tirupati, Andhra Pradesh, India",
    period: "2021 — 2024",
    gpa: "GPA · 8.6 / 10"
  }
];

export const hackathons = [
  "HackOrbit 2025 · MITS Gwalior",
  "HackTank · IIT Kharagpur",
  "Convolve 3.0 · IIT Guwahati"
];

export const spokenLanguages = ["English", "Telugu", "Hindi", "Kannada"];
