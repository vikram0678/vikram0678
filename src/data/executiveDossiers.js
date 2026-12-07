/**
 * Concise 15-Second Executive Engineering Summaries for Featured Flagship Systems
 * Built for Hiring Managers & Staff Engineers:
 * - Zero dense paragraphs or textbook blocks
 * - Short, scannable bold Action -> Outcome bullet points
 */

export const EXECUTIVE_DOSSIERS = {
  // 1. ChatArchive (ID: 2)
  2: {
    highlights: {
      problemFix: [
        {
          label: 'Bottleneck Solved',
          text: 'Synchronous spaCy NER & vector embedding stalled FastAPI event loops, causing HTTP 504 timeouts during spikes.'
        },
        {
          label: 'Architecture Fix',
          text: 'Offloaded heavy NLP/embedding pipelines via immediate HTTP 202 ACKs (<18ms) into a Redis + Celery worker pool.'
        }
      ],
      techChoices: [
        {
          choice: 'Celery Workers over FastAPI BackgroundTasks',
          detail: 'Provides OS-level process isolation and prevents memory exhaustion or GIL blocking on live web APIs.'
        },
        {
          choice: 'PostgreSQL + Qdrant over Unified pgvector',
          detail: 'Isolates relational SQL writes from HNSW vector index rebuilds for consistent <45ms Top-K search.'
        },
        {
          choice: 'SHA-256 Redis Locks (SETNX) + Tenacity DLQ',
          detail: 'Guarantees task idempotency across crashes and zero chat transcript loss under transient DB disconnects.'
        }
      ],
      impact: [
        '<18ms non-blocking ingestion ACK up to 10,000 msgs/min',
        '<45ms hybrid semantic + SQL search across 500k+ customer chats',
        '384-dim dense embeddings processed with 0% ingestion drop rate'
      ]
    }
  },

  // 2. VIGIL-FLOOD (ID: 15)
  15: {
    highlights: {
      problemFix: [
        {
          label: 'Failure Domain Solved',
          text: 'Mountain cloudbursts knock out cellular towers and wash away river sensors right when flood alerts are needed most.'
        },
        {
          label: 'Architecture Fix',
          text: 'Paired 60 FPS WebSockets & IMD/IoT surge filters (>40mm/h) with autonomous dead-man switch failover to satellite feeds.'
        }
      ],
      techChoices: [
        {
          choice: 'XGBoost + LightGBM + TreeSHAP XAI over Black-Box DL',
          detail: 'Delivers mathematically explainable hazard predictions validated across 280k historical records + ISRO 30m DEM terrain.'
        },
        {
          choice: 'FastAPI WebSockets over REST Polling',
          detail: 'Streams live telemetry to emergency dashboards with 0ms buffering delay and prevents surge connection exhaustion.'
        },
        {
          choice: 'CAP-SACHET XML & Offline LoRaWAN 868MHz',
          detail: 'Triggers solar-backed edge sirens and SMS Cell Broadcasts across 26 pilot villages even during complete internet blackouts.'
        }
      ],
      impact: [
        '0ms alert downtime verified during simulated physical sensor blackouts',
        '100% physical mass-conservation bounds enforced with TreeSHAP explainability',
        'Real-time geospatial hazard scoring across 26 pilot mountain villages'
      ]
    }
  },

  // 3. Pydantic-Recovery-Router (ID: 16)
  16: {
    highlights: {
      problemFix: [
        {
          label: 'LLMOps Failure Solved',
          text: 'Non-deterministic LLM outputs drop required keys or return mismatched types, crashing downstream SQL tables with HTTP 500 errors.'
        },
        {
          label: 'Architecture Fix',
          text: 'Inserted a Rust-compiled Pydantic v2 gate + AST reflection compiler triggering bounded T=0.0 micro-retries before DB persistence.'
        }
      ],
      techChoices: [
        {
          choice: 'Minimal AST Error Diff over Full Prompt Re-Generation',
          detail: 'Passes only violated schema fields to the LLM for correction, cutting retry token overhead by 75%.'
        },
        {
          choice: 'Pydantic v2 Rust Core over Pure Python JSONSchema',
          detail: 'Executes nested AST and regex boundary enforcement 5x-10x faster (<5ms core validation, <25ms total overhead).'
        },
        {
          choice: 'Circuit-Breaker + Redis DLQ (Max 2 Retries)',
          detail: 'Trips cleanly at a 15% error threshold to prevent upstream LLM rate-limit cascades and DB corruption.'
        }
      ],
      impact: [
        '98% reduction in production LLM schema serialization crashes',
        '75% token cost savings on automated self-healing retry loops',
        '<25ms total gateway latency overhead with zero corrupted SQL rows'
      ]
    }
  }
};
