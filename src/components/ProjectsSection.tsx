import { useState } from 'react';
import { 
  ShieldCheck, Cpu, Terminal, 
  Database, LineChart, Sparkles, ChevronRight, X, Layers,
  Lock, GitBranch, MapPin, Search, AlertOctagon, Wrench
} from 'lucide-react';
import { GithubIcon } from './Icons';

interface Project {
  id: string;
  title: string;
  category: 'handshake' | 'systems' | 'fullstack' | 'security' | 'ml';
  categoryLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  badge?: string;
  featured?: boolean;
  architectureDetails: {
    overview: string;
    keyDecisions: string[];
    metrics: { label: string; value: string }[];
  };
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<'all' | 'handshake' | 'systems' | 'fullstack' | 'ml' | 'security'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    // 1. Handshake - OS & systemd
    {
      id: 'handshake-zombie-cgroup',
      title: 'Cascading Zombie-Process & cgroup pids.max Failure Triage',
      category: 'handshake',
      categoryLabel: 'Handshake · OS & SRE Benchmark',
      badge: 'HANDSHAKE CONTRIBUTOR',
      tagline: 'Diagnosing POSIX signal coalescing and cgroup PID exhaustion in systemd worker supervisors.',
      description: 'Authored an advanced Linux systems benchmark reproducing cascading zombie process PID exhaustion in a systemd service. Handled SIGCHLD signal coalescing with async-safe WNOHANG waitpid loops, double-fork grandchild reparenting, and cgroup TasksMax lifecycle rules.',
      highlights: [
        'Identified POSIX SIGCHLD signal coalescing where single waitpid() dropped batched child reaps',
        'Implemented async-signal-safe WNOHANG reap loop with self-pipe notification pattern',
        'Treated KillMode=control-group restart leaks where double-forked orphaned grandchildren persisted',
        'Planted calibrated red-herring decoy: distinguished rising VmRSS memory growth from true PID exhaustion',
        'Deterministic evaluation verifying 0 Z-state processes across synthetic burst-load generators',
      ],
      techStack: ['C (POSIX)', 'Linux Kernel', 'systemd', 'cgroups v2', 'POSIX Signals', 'pids.max', 'Process Lifecycle'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      featured: true,
      architectureDetails: {
        overview: 'Simulates a production-grade worker supervisor daemon. Under burst load, un-reaped zombie processes consume OS PIDs until the systemd cgroup pids.max is saturated, causing subsequent fork() syscalls to fail with EAGAIN (Resource temporarily unavailable).',
        keyDecisions: [
          'Replaced single waitpid() with while((pid = waitpid(-1, &status, WNOHANG)) > 0) to reap all coalesced child exits.',
          'Maintained strict async-signal safety: zero malloc/printf or non-reentrant logging inside the SIGCHLD signal handler.',
          'Eliminated double-fork daemonization to let systemd natively supervise child lifecycles without orphan leakage on restart.',
        ],
        metrics: [
          { label: 'Category', value: 'OS & Service Mgmt' },
          { label: 'Signal Safety', value: '100% Async-Safe' },
          { label: 'Verification', value: 'Zero Zombies @ Burst' },
          { label: 'Fault Isolation', value: 'cgroup pids.max' },
        ],
      },
    },

    // 2. Handshake - ML & Representation Learning
    {
      id: 'handshake-embedding-whitening',
      title: 'Degraded Embedding Space Repair & Truncated Covariance Whitening',
      category: 'ml',
      categoryLabel: 'Handshake · ML & Representation Learning',
      badge: 'HANDSHAKE CONTRIBUTOR',
      tagline: 'Repairing degraded production vector stores via rank-truncated covariance whitening and HAC.',
      description: 'Engineered an unsupervised representation learning pipeline to restore anisotropic embedding spaces. Implemented biased (N) covariance estimation, automatic rank truncation for near-zero eigenvalues (lambda_i < eps_rank), L2 normalization, duplicate entity resolution graphs, and cosine Davies-Bouldin metrics.',
      highlights: [
        'Automatic rank selection: eigenvalue decomposition discarding near-null components to prevent noise amplification',
        'Whitening transform using biased (N) covariance estimator with regularization W = diag(1/sqrt(lambda + 1e-6)) * V^T',
        'Graph-based duplicate entity resolution with connected components at threshold T on normalized embeddings',
        'Hierarchical agglomerative clustering (HAC) with complete linkage and tie-break invariance guarantees',
        'Custom Davies-Bouldin index & Silhouette scoring formulated specifically in unit-sphere cosine space',
      ],
      techStack: ['Python', 'NumPy', 'SciPy', 'Representation Learning', 'Eigendecomposition', 'HAC Clustering', 'Vector Math'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      featured: true,
      architectureDetails: {
        overview: 'Audits and repairs corrupted enterprise vector stores suffering from low-rank correlated noise, near-duplicate entities, and heterogeneous cluster density prior to downstream RAG and semantic search.',
        keyDecisions: [
          'Biased N covariance calculation satisfies mathematical alignment with population embedding distributions.',
          'Dropping near-null eigenvalues below eps_rank prevents catastrophic noise inflation caused by inverting near-zero terms.',
          'Deduplication strictly applied after rank whitening but before hierarchical clustering.',
        ],
        metrics: [
          { label: 'Tolerance Band', value: 'atol = 1e-6' },
          { label: 'Metric Space', value: 'Cosine Unit Sphere' },
          { label: 'Cluster Order', value: 'Canonical Index' },
          { label: 'Noise Rejection', value: 'Rank-Truncated' },
        ],
      },
    },

    // 3. Handshake - Data Processing & Geospatial ETL
    {
      id: 'handshake-geospatial-telemetry',
      title: 'Multi-UTM Fleet Telemetry & DST-Safe Dwell-Time Pipeline',
      category: 'handshake',
      categoryLabel: 'Handshake · Geospatial ETL Benchmark',
      badge: 'HANDSHAKE CONTRIBUTOR',
      tagline: 'High-precision geospatial telemetry processing across UTM seams with DST fall-back arithmetic.',
      description: 'Engineered an end-to-end geospatial ETL pipeline ingesting irregular GPS fleet telemetry. Handled multi-region UTM zone reprojections across boundary seams, planar speed outlier filtering (90 km/h threshold), zone polygon holes, deterministic priority tie-breaking, and DST fall-back interval accounting in UTC.',
      highlights: [
        'Multi-region UTM coordinate reference system (CRS) reprojection across adjacent zones and boundary seams',
        'Planar speed outlier detection (90 km/h / 25 m/s threshold) with middle-point spike removal',
        'Deterministic zone overlap resolution using explicit zone_priority with interior polygon hole exclusion',
        'DST fall-back repeat-hour handling: anchored all interval math in UTC to eliminate negative/double counting',
        'Non-interpolated ping-snap timestamping rule matching ground-truth golden visit boundaries',
      ],
      techStack: ['Python', 'PostGIS', 'GeoPandas', 'Shapely', 'UTM Projections', 'ETL Pipelines', 'Spatial Joins'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      architectureDetails: {
        overview: 'Processes last-mile delivery fleet telematics into billing and SLA dwell summaries across multi-UTM municipal boundaries with strict geometric precision.',
        keyDecisions: [
          'Points are reprojected into their specific local UTM zone before any Euclidean distance calculation.',
          'A fixed 45-second continuous dwell smoothing threshold prevents false-positive boundary oscillations.',
          'All metric operations are computed in UTC and converted to local timezone only during daily rollup formatting.',
        ],
        metrics: [
          { label: 'Outlier Precision', value: '>= 95% Detected' },
          { label: 'Dwell Tolerance', value: '+-1% Golden Match' },
          { label: 'CRS Support', value: 'Multi-UTM Seam' },
          { label: 'Time Horizon', value: 'DST-Safe UTC' },
        ],
      },
    },

    // 4. Handshake - Security & Network Forensics
    {
      id: 'handshake-dns-tunnel-forensics',
      title: 'Dual-Sensor PCAPNG DNS-Tunnel Exfiltration Forensics',
      category: 'security',
      categoryLabel: 'Handshake · Network Forensics & DFIR',
      badge: 'HANDSHAKE CONTRIBUTOR',
      tagline: 'Multi-sensor PCAPNG clock alignment, NAT/DHCP attribution, and DNS-tunnel file recovery.',
      description: 'Developed a network incident response analyzer ingesting dual-sensor PCAPNG captures (SPAN port + NAT gateway). Aligned cross-sensor clock drift, deduplicated TCP/UDP retransmissions, resolved time-bounded DHCP leases, and reconstructed an encoded DNS-tunnel to recover the exact exfiltrated binary.',
      highlights: [
        'Cross-sensor clock alignment using co-observed TCP/IP payload hashes and sequence numbers',
        'Time-bounded DHCP lease and NAT port mapping resolution for accurate host attribution',
        'Reassembled interleaved UDP and TCP DNS fallback streams across multiple capture vantage points',
        'Decoded custom tunnel framing, verified checksums, and reconstructed byte-identical recovered.bin',
        'Emitted structured incident.json attribution schema matching SHA-256 reference hashes',
      ],
      techStack: ['Python', 'PCAPNG Forensics', 'Scapy / dpkt', 'Network Protocols', 'DNS Tunneling', 'DFIR', 'SHA-256'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      featured: true,
      architectureDetails: {
        overview: 'Reconstructs covert C2 and exfiltration channels hidden within recursive DNS query/response metadata across heterogeneous capture vantage points.',
        keyDecisions: [
          'Sensor A is designated the canonical UTC reference; Sensor B timestamps are shifted by computed clock delta.',
          'Content-based packet deduplication prevents duplicate SPAN/NAT observations from corrupting tunnel reassembly.',
          'Handles UDP-to-TCP DNS fallback framing transitions transparently.',
        ],
        metrics: [
          { label: 'Recovery Match', value: 'Byte-Identical (100%)' },
          { label: 'Clock Tolerance', value: '+-1ms Alignment' },
          { label: 'Forensics Mode', value: 'Dual-Sensor SPAN/NAT' },
          { label: 'Transport', value: 'DNS UDP + TCP' },
        ],
      },
    },

    // 5. Handshake - Build & Release Management
    {
      id: 'handshake-cmake-odr',
      title: 'Multi-Target CMake Diamond Dependency & ODR Collision Resolver',
      category: 'handshake',
      categoryLabel: 'Handshake · Build Systems & Release Eng',
      badge: 'HANDSHAKE CONTRIBUTOR',
      tagline: 'Resolving diamond dependency collisions and non-reproducible builds across multi-target CMake C++ trees.',
      description: 'Engineered a hermetic CMake build system configuration benchmark resolving diamond dependency collisions across shared libraries (libcore, libnet, libplugin). Corrected FetchContent commit pinning, audited PUBLIC vs PRIVATE link visibility, and implemented CMake package version guards.',
      highlights: [
        'Consolidated multiple divergent FetchContent declarations to a single, hermetically pinned commit hash',
        'Eliminated One Definition Rule (ODR) duplicate symbol collisions detected via nm -D and readelf',
        'Audited target_link_libraries visibility: enforced PRIVATE for implementation types and PUBLIC for header APIs',
        'Authored write_basic_package_version_file with SameMajorVersion compatibility guards for consumers',
        'Verified out-of-tree clean build reproducibility without external network dependency',
      ],
      techStack: ['CMake', 'C++ Shared Libraries', 'FetchContent', 'ODR Symbol Analysis', 'nm / readelf', 'Hermetic Builds'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      architectureDetails: {
        overview: 'Simulates a complex multi-component C++ SDK. Inconsistent dependency vendoring caused duplicate strong symbol definitions on clean builds despite passing incremental builds.',
        keyDecisions: [
          'Replaced floating branch references with a unified, verified commit SHA in the FetchContent manifest.',
          'Target link visibility configured strictly by analyzing whether JSON types appear in public headers.',
          'PackageConfig.cmake enforces strict configure-time version checking for downstream consumers.',
        ],
        metrics: [
          { label: 'Build Hermeticity', value: '100% Clean Cache' },
          { label: 'ODR Collisions', value: 'Zero Duplicates' },
          { label: 'Visibility', value: 'PUBLIC / PRIVATE Validated' },
          { label: 'Config Guard', value: 'SameMajorVersion' },
        ],
      },
    },

    // 6. Systems - VSAM Modernization
    {
      id: 'vsam-ksds-benchmark',
      title: 'VSAM KSDS Legacy Modernization & AI Benchmark',
      category: 'systems',
      categoryLabel: 'Rust · COBOL · Mainframe Systems',
      badge: 'HANDSHAKE / BENCHMARK',
      tagline: 'Hard-difficulty benchmark translating legacy COBOL VSAM KSDS files into idiomatic Rust.',
      description: 'Engineered a terminal benchmark translating legacy COBOL (POLREAD.cbl) to high-performance Rust, handling multi-volume VSAM KSDS records, COMP-3 packed decimals, IBM037 EBCDIC codepages, and a 461-line PyTest cryptographic anti-cheating suite.',
      highlights: [
        'Decodes IBM COMP-3 (packed decimal) format and converts IBM037/IBM500 EBCDIC to ASCII',
        'Multi-volume primary key merging with sort guarantees and FILE STATUS simulation (21, 22, 23, 92)',
        'Binary-level corruption detection across 3 VSAM volumes with CRC-32 CI checksum verification',
        'Engineered a 461-line PyTest anti-cheating cryptographic assertion suite',
        'Deterministic JSON serialization using Rust BTreeMap and HashSet data structures',
      ],
      techStack: ['Rust', 'COBOL', 'EBCDIC', 'VSAM KSDS', 'CRC-32', 'Docker', 'Python (pytest)'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      featured: true,
      architectureDetails: {
        overview: 'Created an end-to-end binary emulation and translation engine in Rust that parses raw IBM mainframe disk images, extracts variable-length VSAM Control Intervals (CIs), validates record boundaries, and normalizes financial packed decimals.',
        keyDecisions: [
          'Bitwise nibble extraction algorithms handle sign nibbles (0xC, 0xD, 0xF) for COMP-3 packed data.',
          'Multi-volume merge algorithm uses a min-heap priority queue for deterministic O(N log K) ordering.',
          'PyTest test harness verifies binary-tied cryptographic hashes to prevent LLMs from hardcoding outputs.',
        ],
        metrics: [
          { label: 'Test Suite Lines', value: '461 lines PyTest' },
          { label: 'Codepages', value: 'IBM037 & IBM500' },
          { label: 'Validation', value: 'CRC-32 CI Checksums' },
          { label: 'Output', value: 'Zero-Copy Rust BTreeMap' },
        ],
      },
    },

    // 7. Full Stack - Trading Simulator
    {
      id: 'trading-simulator',
      title: 'Real-Time Trading Simulator & Exchange Engine',
      category: 'fullstack',
      categoryLabel: 'MERN & Real-Time Engine',
      tagline: 'High-frequency simulated trading platform with $100K virtual capital & live WebSocket feeds.',
      description: 'Built a full-stack MERN application enabling users to practice stock and crypto trading with live WebSocket streaming price feeds, TradingView candlestick charts, and atomic MongoDB transactions for zero-loss trade execution.',
      highlights: [
        'Live WebSocket price feeds with millisecond tick dispatching',
        'Real-time portfolio tracking with realized & unrealized P&L calculations',
        'Cost-basis accounting supporting both FIFO and Weighted Average Cost',
        'Competitive trading tournament engine with symbol restrictions & leaderboards',
        'Production-grade backend with JWT auth & MongoDB multi-document transactions',
      ],
      techStack: ['MERN Stack', 'React', 'Node.js', 'Express', 'MongoDB', 'WebSockets', 'TradingView', 'JWT'],
      githubUrl: 'https://github.com/Prathameshswami2722/trading-simulator',
      featured: true,
      architectureDetails: {
        overview: 'Engineered a dual-pipeline architecture: incoming WebSocket ticker feeds are broadcast to connected React clients via low-overhead pub/sub, while order execution triggers ACID-compliant MongoDB transactions.',
        keyDecisions: [
          'MongoDB transactions guarantee atomicity between cash balance deductions and portfolio position updates.',
          'FIFO position queue algorithm precisely determines taxable realized gains on partial sells.',
          'Client-side state reconciliation keeps UI smooth even during volatile market fluctuations.',
        ],
        metrics: [
          { label: 'Virtual Capital', value: '$100,000' },
          { label: 'Price Feed Latency', value: '<25ms' },
          { label: 'Trade Atomicity', value: '100% ACID' },
          { label: 'Supported Symbols', value: 'Crypto + Equities' },
        ],
      },
    },

    // 8. Systems - DistributedFS
    {
      id: 'distributed-fs',
      title: 'DistributedFS: Fault-Tolerant Distributed File System',
      category: 'systems',
      categoryLabel: 'Rust Systems & Raft Consensus',
      tagline: 'Horizontally scalable distributed file system with Raft consensus and Reed-Solomon erasure coding.',
      description: 'Designed and implemented a fault-tolerant distributed file system from scratch in Rust, featuring automatic leader election in under 500ms, Reed-Solomon erasure coding tolerating up to 2 concurrent node failures, and gRPC bidirectional replication streaming.',
      highlights: [
        'Raft Consensus with leader heartbeats, term election, and log entry replication',
        'Reed-Solomon (3 Data + 2 Parity) erasure coding achieving 99.9% durability',
        'gRPC bidirectional streaming for inter-node communication and heartbeat monitoring',
        'Client-side library with transparent retry logic and consistent hashing shard routing',
        'Prometheus metrics & Grafana dashboards for cluster health and replication lag tracking',
        'Containerized with Docker Compose; Python chaos testing for network partitions',
      ],
      techStack: ['Rust', 'gRPC', 'Raft Consensus', 'Reed-Solomon', 'Docker Compose', 'Python Chaos Testing', 'Prometheus', 'Grafana'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      featured: true,
      architectureDetails: {
        overview: 'Built around a strong leader model using the Raft consensus algorithm. Data files are split into chunks, encoded with Reed-Solomon polynomials, and distributed across nodes using consistent hashing rings.',
        keyDecisions: [
          'Append-only Write-Ahead Logging (WAL) ensures crash consistency across all active cluster nodes.',
          'Reed-Solomon encoding provides 2-node fault tolerance at a fraction of 3x replication storage overhead.',
          'Failover detection bounded to <500ms using randomized election timeouts between 150ms and 300ms.',
        ],
        metrics: [
          { label: 'Durability', value: '99.9%' },
          { label: 'Failover Detection', value: '<500ms' },
          { label: 'Fault Tolerance', value: '2 Node Crashes' },
          { label: 'Protocol', value: 'gRPC / Protobuf' },
        ],
      },
    },

    // 9. AI - Document Workflow Platform
    {
      id: 'ai-document-platform',
      title: 'AI-Powered Document Workflow & Hybrid RAG Platform',
      category: 'fullstack',
      categoryLabel: 'Enterprise MERN & Hybrid RAG',
      tagline: 'Enterprise multi-tenant document management system with asynchronous OCR and hybrid RAG search.',
      description: 'Built an enterprise-grade document platform featuring secure Role-Based Access Control (RBAC), audit logging, asynchronous ingestion pipelines, OCR text extraction, and vector embedding with hybrid keyword + vector semantic search (RAG).',
      highlights: [
        'Asynchronous ingestion pipeline with OCR, metadata extraction, and vector embedding',
        'Hybrid RAG engine combining BM25 keyword matching + vector cosine similarity',
        'Fine-grained Role-Based Access Control (RBAC) and immutable audit log streams',
        'SLA-based approval workflows with real-time status updates and notifications',
        'Containerized microservices using Docker, Redis queues, and OpenAPI documentation',
      ],
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Hybrid RAG', 'OCR', 'Docker', 'OpenAPI', 'JWT'],
      githubUrl: 'https://github.com/Prathameshswami2722',
      featured: true,
      architectureDetails: {
        overview: 'Designed a resilient decoupled pipeline: document uploads are pushed to Redis queues, processed by background OCR workers, chunked, embedded, and indexed into a vector store alongside keyword indexes.',
        keyDecisions: [
          'Hybrid retrieval solves the vocabulary mismatch problem in standard vector-only RAG systems.',
          'Strict tenant isolation ensures vector queries never traverse boundaries outside the authenticated JWT scope.',
          'Redis job queues handle burst ingestion without degrading web server response times.',
        ],
        metrics: [
          { label: 'Search Latency', value: '<80ms' },
          { label: 'Tenant Isolation', value: '100% Cryptographic' },
          { label: 'Retrieval Engine', value: 'Hybrid (BM25 + Vector)' },
          { label: 'Doc Ingestion', value: 'Async Workers' },
        ],
      },
    },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter || (filter === 'handshake' && (p.badge?.includes('HANDSHAKE') || p.category === 'handshake')));

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto" id="projects">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>ENGINEERING & BENCHMARK PORTFOLIO</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white">
            Projects & <span className="text-primary italic">Contributions</span>
          </h2>
          <p className="text-zinc-400 mt-2 max-w-xl text-sm sm:text-base font-light">
            Production full-stack platforms, low-level systems in Rust/C, and authored AI benchmark tasks contributed at Handshake.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#0e111a] rounded-2xl border border-white/10 self-start md:self-auto">
          {[
            { key: 'all', label: 'All Projects (9)' },
            { key: 'handshake', label: 'Handshake Contribs (6)' },
            { key: 'systems', label: 'Systems & OS' },
            { key: 'fullstack', label: 'MERN & Trading' },
            { key: 'ml', label: 'ML & Vectors' },
            { key: 'security', label: 'Security & Forensics' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                filter === tab.key
                  ? 'bg-primary text-white shadow-glow-primary'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group relative rounded-[28px] border border-white/10 bg-[#0d0f18]/85 hover:bg-[#121522]/95 transition-all duration-300 p-6 flex flex-col justify-between hover:border-primary/40 hover:shadow-2xl hover:-translate-y-1 backdrop-blur-md"
          >
            <div>
              {/* Category & Status */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-semibold">
                  {project.categoryLabel}
                </span>

                {project.badge ? (
                  <span className="flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 font-bold">
                    <ShieldCheck className="w-3 h-3 text-primary" />
                    {project.badge}
                  </span>
                ) : project.featured ? (
                  <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    <Sparkles className="w-3 h-3 text-primary" />
                    FEATURED
                  </span>
                ) : null}
              </div>

              {/* Title & Tagline */}
              <h3 className="font-serif text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm font-light mb-4 line-clamp-3 leading-relaxed">
                {project.description}
              </p>

              {/* Key Bullet Highlights */}
              <ul className="space-y-1.5 mb-6 text-xs text-zinc-300">
                {project.highlights.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span className="line-clamp-2">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.techStack.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-black/40 text-zinc-300 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="text-[10px] font-mono px-2 py-1 rounded-lg bg-black/40 text-zinc-500 border border-white/5">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-primary transition-colors"
                >
                  <span>Architecture Deep-Dive</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Repository"
                      className="p-2 rounded-xl bg-white/5 hover:bg-primary/20 text-zinc-400 hover:text-white transition-colors border border-white/5"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href="#sandbox"
                    className="p-2 rounded-xl bg-white/5 hover:bg-primary/20 text-zinc-400 hover:text-white transition-colors border border-white/5"
                    title="Test interactive sandbox"
                  >
                    <Terminal className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Architecture Deep Dive Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-3xl bg-[#0e111a] border border-white/15 rounded-[32px] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-primary font-bold uppercase tracking-wider">
                    {selectedProject.categoryLabel}
                  </span>
                  {selectedProject.badge && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-bold">
                      {selectedProject.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedProject.architectureDetails.metrics.map((m, i) => (
                <div key={i} className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-center">
                  <div className="text-[10px] font-mono text-zinc-400 uppercase">{m.label}</div>
                  <div className="text-sm sm:text-base font-mono font-bold text-white mt-0.5">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Architecture Overview */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-zinc-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-primary" />
                <span>System Architecture Overview</span>
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed font-sans font-light bg-black/40 p-4 rounded-2xl border border-white/5">
                {selectedProject.architectureDetails.overview}
              </p>
            </div>

            {/* Key Engineering Decisions */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-zinc-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Critical Technical Decisions & Invariants</span>
              </h4>
              <ul className="space-y-2">
                {selectedProject.architectureDetails.keyDecisions.map((dec, i) => (
                  <li key={i} className="text-xs text-zinc-300 p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{dec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complete Tech Stack */}
            <div>
              <h4 className="text-xs font-mono uppercase text-zinc-400 mb-2">Technologies & Protocols</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, i) => (
                  <span key={i} className="text-xs font-mono px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-zinc-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              {selectedProject.githubUrl ? (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono font-bold transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View GitHub</span>
                </a>
              ) : <div />}

              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold font-mono transition-all shadow-glow-primary"
              >
                Close Deep-Dive
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
