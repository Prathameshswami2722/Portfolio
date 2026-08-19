import { Briefcase, GraduationCap, Calendar, MapPin, Award, CheckCircle2, BookOpen, ShieldCheck, Terminal, Cpu } from 'lucide-react';

export function ExperienceSection() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto" id="experience">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary mb-3">
          <Briefcase className="w-3.5 h-3.5" />
          <span>CAREER & CONTRIBUTIONS</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
          Experience & <span className="text-primary italic">Contributions</span>
        </h2>
        <p className="text-zinc-400 max-w-2xl text-sm sm:text-base font-light">
          Engineering contributions across production systems, AI evaluation benchmarks at Handshake, and computer science foundations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Handshake Contributor Card */}
        <div className="glass-card rounded-[32px] border border-primary/30 p-6 sm:p-8 relative overflow-hidden bg-[#0d0f19]/90 backdrop-blur-xl space-y-4 shadow-glow-primary">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/40 font-bold flex items-center gap-1 w-fit">
                <ShieldCheck className="w-3 h-3 text-primary" />
                ACTIVE CONTRIBUTOR
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                Systems & AI Benchmark Contributor
              </h4>
              <div className="text-sm font-semibold text-primary">Handshake</div>
            </div>

            <div className="flex flex-col items-end text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                <span>2024 – Present</span>
              </div>
              <span className="text-zinc-500 text-[11px] mt-0.5">Advanced Engineering</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            Authored 6+ hard-difficulty systems, AI representation, network forensics, and build infrastructure benchmarks designed for frontier AI evaluation.
          </p>

          <ul className="space-y-2 pt-2 border-t border-white/5 text-xs text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span><strong>OS & systemd:</strong> Diagnosed layered zombie-process PID exhaustion & <code className="text-primary font-mono">cgroup pids.max</code> collapse with async-safe <code className="text-primary font-mono">WNOHANG</code> loops.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span><strong>ML Representations:</strong> Built rank-truncated covariance whitening, duplicate resolution graphs, and cosine Davies-Bouldin metrics.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span><strong>DFIR & Security:</strong> Designed dual-sensor PCAPNG clock alignment, NAT/DHCP attribution, and DNS-tunnel byte recovery.</span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
            {['Linux Internals', 'systemd', 'C / C++', 'Eigendecomposition', 'PCAPNG Forensics', 'CMake ODR'].map((tag, i) => (
              <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-black/40 text-primary border border-primary/20">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Full Stack Intern Card */}
        <div className="glass-card rounded-[32px] border border-white/10 p-6 sm:p-8 relative overflow-hidden bg-[#0d0f19]/80 backdrop-blur-xl space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 font-bold">
                INTERNSHIP
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                Full Stack Developer Intern
              </h4>
              <div className="text-sm font-medium text-zinc-300">Software Engineering Team</div>
            </div>

            <div className="flex flex-col items-end text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>Completed Term</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5 text-zinc-500">
                <MapPin className="w-3.5 h-3.5" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            Delivered production features using the MERN stack, implementing asynchronous workflows, WebSocket channels, and modular React components.
          </p>

          <ul className="space-y-2 pt-2 border-t border-white/5 text-xs text-zinc-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Built robust RESTful APIs and connected reactive UI components with zero-loss data updates.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Assisted in performance profiling, unit testing, and memory leak triage across production microservices.</span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
            {['MERN Stack', 'React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'].map((tag, i) => (
              <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-black/40 text-zinc-400 border border-white/5">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Education Card */}
        <div className="glass-card rounded-[32px] border border-white/10 p-6 sm:p-8 relative overflow-hidden bg-[#0d0f19]/80 backdrop-blur-xl space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 font-bold">
                UNDERGRADUATE
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mt-2">
                B.Tech – Computer Science
              </h4>
              <div className="text-sm font-medium text-zinc-300">ITM Navi Mumbai</div>
            </div>

            <div className="flex flex-col items-end text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>Graduation: 2028</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5 text-emerald-400 font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>CGPA: 8.1 / 10.0</span>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
            Strong foundation in Operating Systems internals, distributed protocols, compiler pipelines, and Database Management Systems.
          </p>

          <div className="space-y-1.5 pt-2 border-t border-white/5 text-xs text-zinc-300">
            <div className="p-2 bg-black/40 rounded-xl border border-white/5">• Data Structures & Algorithms</div>
            <div className="p-2 bg-black/40 rounded-xl border border-white/5">• Operating Systems & Kernel Internals</div>
            <div className="p-2 bg-black/40 rounded-xl border border-white/5">• Computer Networks & Distributed Systems</div>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2 mt-2">
            <Award className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Active open source author with 60+ GitHub repos and production-grade benchmark suites.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
