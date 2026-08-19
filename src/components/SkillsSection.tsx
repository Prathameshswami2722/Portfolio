import { useState } from 'react';
import { 
  Code2, Cpu, Database, Server, Terminal, Wrench, 
  Layers, ShieldCheck, CheckCircle2, Sparkles, Lock, GitBranch 
} from 'lucide-react';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const skillGroups = [
    {
      title: 'OS Internals, SRE & Systems',
      icon: Cpu,
      accentColor: 'text-primary',
      borderColor: 'border-primary/30',
      description: 'POSIX signal safety, Linux process lifecycles, cgroup v2 resource limits, and kernel runtime triage.',
      skills: [
        { name: 'POSIX Signals & Reaping', level: 'Benchmark Author', desc: 'SIGCHLD coalescing, async-safe WNOHANG loops, self-pipes' },
        { name: 'systemd & cgroups v2', level: 'Advanced SRE', desc: 'TasksMax / pids.max, KillMode lifecycle, service recovery' },
        { name: 'Rust Systems Programming', level: 'Production Grade', desc: 'Raft consensus, Reed-Solomon, zero-copy BTreeMaps' },
        { name: 'C & Linux System Calls', level: 'Low-Level Core', desc: 'fork, execve, waitpid, IPC, /proc diagnostics' },
        { name: 'COBOL & Mainframe', level: 'Legacy Modernization', desc: 'IBM EBCDIC (037/500), COMP-3, VSAM KSDS files' },
        { name: 'Chaos & Test Automation', level: 'Deterministic', desc: '461-line cryptographic PyTest suites, synthetic fault trees' },
      ],
    },
    {
      title: 'Full Stack & Web Engineering',
      icon: Code2,
      accentColor: 'text-amber-400',
      borderColor: 'border-amber-500/30',
      description: 'Architecting high-throughput MERN applications with real-time WebSocket feeds and atomic database transactions.',
      skills: [
        { name: 'MERN Stack', level: 'Production Proficient', desc: 'MongoDB, Express.js, React, Node.js' },
        { name: 'Real-Time WebSockets', level: 'High Concurrency', desc: 'Sub-millisecond price streams, order books, chat feeds' },
        { name: 'React & Next.js', level: 'Advanced UI', desc: 'State machines, SSR, Tailwind CSS, Canvas shaders' },
        { name: 'TypeScript & JavaScript', level: 'Advanced', desc: 'ESNext, strict type systems, async event loops' },
        { name: 'RESTful APIs & OpenAPI', level: 'Architectural', desc: 'Swagger/OpenAPI schemas, versioned microservices' },
        { name: 'JWT & RBAC Security', level: 'Enterprise', desc: 'Fine-grained permissions, encrypted tokens, session auth' },
      ],
    },
    {
      title: 'Machine Learning & Geospatial ETL',
      icon: Database,
      accentColor: 'text-purple-400',
      borderColor: 'border-purple-500/30',
      description: 'Mathematical representation learning, vector space repair, and multi-region geospatial data pipelines.',
      skills: [
        { name: 'Rank-Truncated Whitening', level: 'Representation ML', desc: 'Eigenvalue thresholding, biased covariance estimation' },
        { name: 'Hierarchical Clustering (HAC)', level: 'Algorithms', desc: 'Complete linkage, tie-break invariance, canonical IDs' },
        { name: 'Cosine-Space Metrics', level: 'Exact Formulations', desc: 'Cosine Davies-Bouldin index & Silhouette scoring' },
        { name: 'Multi-UTM Geospatial ETL', level: 'Cartographic Data', desc: 'Cross-seam reprojections, Shapely/GeoPandas, PostGIS' },
        { name: 'DST-Safe Temporal Math', level: 'High Precision', desc: 'UTC-anchored interval math across repeat-hour fallbacks' },
        { name: 'Hybrid Vector RAG', level: 'Semantic Search', desc: 'BM25 keyword matching + dense vector similarity' },
      ],
    },
    {
      title: 'Security, DFIR & Build Infrastructure',
      icon: Wrench,
      accentColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/30',
      description: 'Network forensics, PCAPNG session reconstruction, and hermetic CMake build system configuration.',
      skills: [
        { name: 'PCAPNG Forensics & DFIR', level: 'Incident Response', desc: 'Dual-sensor alignment, SPAN/NAT packet deduplication' },
        { name: 'DNS Tunnel Reconstruction', level: 'Protocol Reverse-Eng', desc: 'Multi-vantage reassembly, byte-identical recovery' },
        { name: 'CMake & Dependency Pinning', level: 'Build Engineering', desc: 'Diamond dependency resolution, FetchContent commit tags' },
        { name: 'ODR Symbol Analysis', level: 'C++ Linker Internals', desc: 'nm / readelf duplicate detection, PUBLIC/PRIVATE scoping' },
        { name: 'Docker & Cluster Tooling', level: 'Containerization', desc: 'Multi-stage Dockerfiles, Docker Compose clusters' },
        { name: 'Prometheus & Grafana', level: 'Telemetry', desc: 'Cluster replication lag, Raft metrics, failover monitors' },
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto" id="skills">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary mb-3">
          <Layers className="w-3.5 h-3.5" />
          <span>TECHNICAL COMPETENCIES</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
          Skills & Architecture <span className="text-primary italic">Matrix</span>
        </h2>
        <p className="text-zinc-400 max-w-2xl text-sm sm:text-base font-light">
          A rare combination of low-level systems programming, Linux OS internals, machine learning representations, and production full-stack engineering.
        </p>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-8 p-1.5 bg-[#0e111a] rounded-2xl border border-white/10">
          {skillGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === idx
                    ? 'bg-primary text-white shadow-glow-primary'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{group.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Display */}
      <div className="glass-card rounded-[32px] md:rounded-[40px] border border-white/10 p-6 sm:p-8 md:p-10 bg-[#0b0d16]/85 backdrop-blur-xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {skillGroups[activeCategory].title}
            </h3>
          </div>
          <p className="text-zinc-400 text-sm font-light">
            {skillGroups[activeCategory].description}
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups[activeCategory].skills.map((skill, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-white/15 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-white group-hover:text-primary transition-colors text-sm">
                    {skill.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {skill.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Handshake / Production Verified</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
