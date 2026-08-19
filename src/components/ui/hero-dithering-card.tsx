import { ArrowRight, Terminal } from "lucide-react";
import { useState, Suspense, lazy } from "react";

// Lazy load Dithering from @paper-design/shaders-react as in asset.md
const Dithering = lazy(() =>
  import("@paper-design/shaders-react").then((mod) => ({ default: mod.Dithering }))
);

export function CTASection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-12 w-full flex justify-center items-center px-4 md:px-6" id="home">
      <div 
        className="w-full max-w-7xl relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden rounded-[48px] border border-white/10 bg-[#0d0f18]/80 shadow-2xl min-h-[600px] md:min-h-[640px] flex flex-col items-center justify-center duration-500 backdrop-blur-xl">
          
          {/* Exact Dithering Shader Layer from asset.md */}
          <Suspense fallback={<div className="absolute inset-0 bg-[#0d0f18]/40" />}>
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen">
              <Dithering
                colorBack="#00000000" // Transparent
                colorFront="#EC4E02"  // Accent
                shape="warp"
                type="4x4"
                speed={isHovered ? 0.6 : 0.2}
                className="size-full"
                minPixelRatio={1}
              />
            </div>
          </Suspense>

          <div className="relative z-10 px-6 max-w-4xl mx-auto text-center flex flex-col items-center py-16">
            
            {/* Status Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Handshake Contributor & Systems Engineer
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white mb-8 leading-[1.05]">
              Architecting <br />
              <span className="text-white/80">Scalable Systems.</span>
            </h1>
            
            {/* Description */}
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed font-light">
              Hi, I'm <strong className="text-white font-medium">Prathamesh Swami</strong>. I build high-throughput real-time MERN applications, fault-tolerant distributed platforms in Rust, and authored AI benchmark suites at Handshake.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#projects"
                className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-12 text-base font-medium text-white transition-all duration-300 hover:bg-primary/90 hover:scale-105 active:scale-95 hover:ring-4 hover:ring-primary/20 shadow-glow-primary"
              >
                <span className="relative z-10">Explore Projects</span>
                <ArrowRight className="h-5 w-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#sandbox"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-8 text-base font-medium text-zinc-200 transition-all duration-300 hover:bg-white/10 hover:border-primary/40 hover:text-white hover:scale-105 active:scale-95"
              >
                <Terminal className="h-4 w-4 text-primary" />
                <span>Live Sandboxes</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export const HeroDitheringCard = CTASection;
export default CTASection;
