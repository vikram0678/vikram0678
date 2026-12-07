/**
 * Plain-English Operational Node Info Dictionaries for Interactive Flowchart Inspectors
 */

export const VIGIL_NODES_INFO = {
  user: {
    title: 'User / Multi-Source Field Sensor',
    tech: 'Field Telemetry Edge',
    info: 'Aggregates real-time hydrological sensor feeds and operator monitoring streams across mountain catchments.'
  },
  imd: {
    title: 'IMD Doppler & GPM Sat',
    tech: 'IMD Radar + NASA GPM IMERG',
    info: 'Ingests India Meteorological Department Doppler radar reflectivity and NASA GPM satellite precipitation sweeps.'
  },
  iot: {
    title: 'IoT River & Soil Moisture',
    tech: 'In-Stream Gauges & Piezometers',
    info: 'Streams hydrostatic river column levels, discharge rates, and subsurface piezometer soil pore pressure.'
  },
  filter: {
    title: 'Threshold & Surge Filter',
    tech: 'Real-Time Stream Gate',
    info: 'Evaluates incoming precipitation against the >40mm/h critical rain threshold, branching Normal Range vs Surge Alerts.'
  },
  matrix: {
    title: 'Dynamic Feature Matrix',
    tech: 'Feature Vector Assembler',
    info: 'Fuses temporal rainfall rates, river velocity gradients, and antecedent soil moisture into a real-time feature tensor.'
  },
  fastapi: {
    title: 'FastAPI Hub',
    tech: 'Asynchronous ASGI Hub',
    info: 'High-concurrency AsyncIO orchestrator routing dynamic feature matrices into the Dual-Hazard inference engine.'
  },
  ai_engine: {
    title: 'Dual-Hazard AI Engine',
    tech: 'XGBoost + LightGBM + TreeSHAP XAI',
    info: 'Ensemble model predicting flash-flood & landslide probability with real-time TreeSHAP feature attribution for full explainability.'
  },
  historical: {
    title: 'Historical Disaster Datasets',
    tech: '280k+ Past Event Records',
    info: 'Multi-decade Himalayan & Western Ghats flood and landslide training archive used for extreme outlier calibration.'
  },
  atlas: {
    title: 'ISRO Landslide Atlas',
    tech: 'National Hazard Inventory',
    info: 'Geospatial landslide susceptibility boundaries and historic shear-zone polygon overlays from ISRO.'
  },
  isro_dem: {
    title: 'ISRO DEM',
    tech: 'Bhuvan Cartosat Elevation',
    info: 'High-resolution Indian terrain elevation profiles used to compute watershed catchment accumulation.'
  },
  dem_30m: {
    title: '30m DEM Topography',
    tech: 'Copernicus Digital Elevation',
    info: '30-meter slope gradient, aspect, and channel incision geometry driving infinite-slope Factor of Safety.'
  },
  villages: {
    title: '26 Pilot Mountain Villages',
    tech: 'Hyper-Local Risk Zones',
    info: 'Calibrated vulnerability profiles for 26 high-risk mountain habitations mapped with uphill evacuation shelter routes.'
  },
  dossier: {
    title: 'Interactive 2D/3D Tactical Dossier',
    tech: 'MapLibre + Three.js Command UI',
    info: 'Live 3D mountain digital twin visualizing flood wavefronts, TreeSHAP drivers, and uphill evacuation corridors.'
  },
  cap: {
    title: 'CAP-SACHET & Cell Broadcast SMS',
    tech: 'NDMA CAP XML Standard',
    info: 'Automatically dispatches geo-targeted NDMA Common Alerting Protocol (CAP-SACHET) emergency warnings and SMS cell broadcasts.'
  }
};

export const CHATARCHIVE_NODES_INFO = {
  stream: {
    title: 'Client Chat Stream',
    tech: 'HTTP/2 & WebSockets',
    info: 'Inbound customer support conversation transcripts ingested at peak concurrency without dropping sockets.'
  },
  auth: {
    title: 'JWT Auth & Rate-Limit Bucket',
    tech: 'ASGI Middleware Token Bucket',
    info: 'Validates tenant bearer tokens and absorbs traffic spikes at the ingress boundary before payloads enter the queue.'
  },
  gateway: {
    title: 'FastAPI Async Gateway',
    tech: 'Python 3.12 · ASGI AsyncIO',
    info: 'Validates payload schemas and dispatches background tasks to Redis, immediately freeing the web worker event loop.'
  },
  ack: {
    title: 'HTTP 202 Ingestion ACK',
    tech: 'Sub-18ms Handshake',
    info: 'Returns immediate non-blocking HTTP 202 Accepted acknowledgement to upstream clients in <18ms under burst load.'
  },
  redis: {
    title: 'Redis Task Broker',
    tech: 'Redis 7.2 (volatile-lru)',
    info: 'In-memory message broker buffering up to 10,000 transcripts/min, insulating compute workers from traffic surges.'
  },
  dlq: {
    title: 'Redis DLQ & Retry Backoff',
    tech: 'Tenacity Exponential Jitter',
    info: 'Captures failed messages after 5 exponential backoff retries into a Dead Letter Queue so zero chat logs are ever lost.'
  },
  celery: {
    title: 'Celery Distributed Worker Pool',
    tech: 'Prefork Workers (Prefetch = 1)',
    info: 'Isolated OS worker processes execute heavy NLP & dense embedding jobs completely decoupled from web requests.'
  },
  spacy: {
    title: 'spaCy NLP & NER',
    tech: 'Named Entity & Intent Extraction',
    info: 'Extracts product names, support tags, organizations, and sentiment scores across every conversation turn.'
  },
  vectors: {
    title: '384D Dense Embeddings',
    tech: 'SentenceTransformers Pipeline',
    info: 'Generates compact 384-dimensional dense semantic embeddings optimized for sub-50ms nearest neighbor indexing.'
  },
  router: {
    title: 'Bifurcated Storage Router',
    tech: 'Dual-Persistence Orchestrator',
    info: 'Routes structured relational audit fields to PostgreSQL and dense semantic vectors to Qdrant in coordinated writes.'
  },
  postgres: {
    title: 'PostgreSQL Relational DB',
    tech: 'ACID Relational Storage',
    info: 'Stores exact SQL metadata, timestamps, agent IDs, and customer tags without vector index rebuild lock contention.'
  },
  qdrant: {
    title: 'Qdrant Vector DB',
    tech: 'HNSW Cosine Index (<45ms)',
    info: 'Executes ultra-fast sub-45ms approximate nearest neighbor (ANN) search across 500k+ customer conversations.'
  },
  search: {
    title: 'Agent Intelligence Search',
    tech: 'Sub-45ms Hybrid Top-K API',
    info: 'Empowers support teams to run hybrid relational + semantic queries with sub-45ms end-to-end retrieval latency.'
  }
};

export const PYDANTIC_NODES_INFO = {
  llm: {
    title: 'Raw LLM AI JSON Stream',
    tech: 'Upstream Probabilistic Output',
    info: 'Non-deterministic LLM output streams prone to dropped keys, markdown fences, and wrong primitive types.'
  },
  proxy: {
    title: 'FastAPI Reverse Proxy Hub',
    tech: 'Payload Buffer & Assembler',
    info: 'Intercepts raw upstream AI responses before database serialization, assembling chunks and isolating malformed syntax.'
  },
  core: {
    title: 'Pydantic v2 Compiled Core',
    tech: 'Rust-Compiled Validator (<5ms)',
    info: 'Executes schema validation, strict boundary regex, and nested type coercion 5x-10x faster than Python validators.'
  },
  gate: {
    title: 'AST Schema Validation Gate',
    tech: 'Strict Type Contract Router',
    info: 'Routes clean payloads directly to production PostgreSQL while trapping schema violations for targeted reflection.'
  },
  ast_diff: {
    title: 'AST Error Reflection Compiler',
    tech: 'Minimal JSON Diff Extractor',
    info: 'Extracts exact field violations and mismatched types into a minimal prompt diff, saving 75% retry token overhead.'
  },
  retry: {
    title: 'Self-Healing Micro-Retry Loop',
    tech: 'Bounded LLM Reflection (Max 2)',
    info: 'Reprompts the LLM at temperature 0.0 with exact AST error diffs, achieving 98% automatic schema recovery.'
  },
  dlq: {
    title: 'Circuit-Breaker & Redis DLQ',
    tech: '15% Sliding Error Trip',
    info: 'Trips circuit-breaker protection after max 2 retries to prevent upstream rate-limit cascades, routing to DLQ.'
  },
  postgres: {
    title: 'Clean PostgreSQL Sink',
    tech: 'Zero Malformed Records',
    info: 'Commits 100% schema-validated, type-safe payloads into production analytics and transactional SQL tables.'
  },
  verified: {
    title: '98% Crash Reduction Verified',
    tech: '<25ms Total Gateway Overhead',
    info: 'Eliminates downstream HTTP 500 serialization crashes with near-zero end-to-end validation latency overhead.'
  }
};
