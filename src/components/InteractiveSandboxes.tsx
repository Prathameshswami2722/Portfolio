import { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, RefreshCw, Zap, Server, ShieldCheck, 
  Cpu, FileCode2, Search, Play, CheckCircle2, AlertTriangle, 
  Layers, Database, ArrowRightLeft, DollarSign, Activity, AlertOctagon, Terminal
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function InteractiveSandboxes() {
  const [activeTab, setActiveTab] = useState<'trading' | 'zombie' | 'raft' | 'whitening' | 'vsam'>('trading');

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto relative" id="sandbox">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary mb-4">
          <Zap className="w-3.5 h-3.5" />
          <span>INTERACTIVE SYSTEMS BENCHMARKS & SANDBOXES</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
          Interact with My <span className="text-primary italic">Systems</span>
        </h2>
        <p className="text-zinc-400 max-w-2xl text-sm sm:text-base font-light">
          Test real-time simulations of the architectures, Handshake OS benchmarks, ML whitening algorithms, and distributed protocols I've authored.
        </p>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mt-8 p-1.5 bg-[#0e111a] rounded-2xl border border-white/10 shadow-lg">
          <button
            onClick={() => setActiveTab('trading')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'trading'
                ? 'bg-primary text-white shadow-glow-primary'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>Trading Engine (MERN + WS)</span>
          </button>

          <button
            onClick={() => setActiveTab('zombie')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'zombie'
                ? 'bg-primary text-white shadow-glow-primary'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <AlertOctagon className="w-4 h-4 text-red-400" />
            <span>Handshake OS: Zombie & cgroups</span>
          </button>

          <button
            onClick={() => setActiveTab('raft')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'raft'
                ? 'bg-primary text-white shadow-glow-primary'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Server className="w-4 h-4 text-cyan-400" />
            <span>Raft Consensus (DistributedFS)</span>
          </button>

          <button
            onClick={() => setActiveTab('whitening')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'whitening'
                ? 'bg-primary text-white shadow-glow-primary'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Search className="w-4 h-4 text-purple-400" />
            <span>Handshake ML: Vector Whitening</span>
          </button>

          <button
            onClick={() => setActiveTab('vsam')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'vsam'
                ? 'bg-primary text-white shadow-glow-primary'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileCode2 className="w-4 h-4 text-emerald-400" />
            <span>VSAM EBCDIC → Rust</span>
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      <div className="relative glass-card rounded-[32px] md:rounded-[40px] border border-white/10 p-5 sm:p-8 md:p-10 shadow-2xl bg-[#0a0c14]/85 backdrop-blur-xl">
        {activeTab === 'trading' && <TradingSimulatorDemo />}
        {activeTab === 'zombie' && <ZombieCgroupDemo />}
        {activeTab === 'raft' && <RaftConsensusDemo />}
        {activeTab === 'whitening' && <WhiteningMlDemo />}
        {activeTab === 'vsam' && <VsamDecoderDemo />}
      </div>
    </section>
  );
}

// -------------------------------------------------------------------------------------------------
// 1. TRADING SIMULATOR DEMO
// -------------------------------------------------------------------------------------------------
function TradingSimulatorDemo() {
  const [balance, setBalance] = useState(100000);
  const [portfolio, setPortfolio] = useState<{ [symbol: string]: { units: number; avgCost: number } }>({
    BTC: { units: 0.5, avgCost: 92000 },
    ETH: { units: 4.0, avgCost: 2650 },
    SOL: { units: 25.0, avgCost: 185 },
  });

  const [prices, setPrices] = useState<{ [symbol: string]: { price: number; change24h: number } }>({
    BTC: { price: 95420.5, change24h: 3.4 },
    ETH: { price: 2780.2, change24h: -1.2 },
    SOL: { price: 198.8, change24h: 7.8 },
  });

  const [selectedAsset, setSelectedAsset] = useState<'BTC' | 'ETH' | 'SOL'>('BTC');
  const [tradeAmount, setTradeAmount] = useState<number>(1);
  const [logs, setLogs] = useState<string[]>([
    '[WebSocket Engine]: Connected to ws://trading-stream:8080/feed',
    '[Order Book]: Subscribed to BTC-USDT, ETH-USDT, SOL-USDT depth=20',
    '[P&L Accounting]: Loaded FIFO cost basis tracker initialized with $100,000 virtual capital',
  ]);

  // Simulate WebSocket Price Ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((key) => {
          const deltaPercent = (Math.random() - 0.49) * 0.4;
          const newPrice = next[key].price * (1 + deltaPercent / 100);
          next[key] = {
            price: parseFloat(newPrice.toFixed(key === 'BTC' ? 1 : 2)),
            change24h: parseFloat((next[key].change24h + deltaPercent * 0.1).toFixed(2)),
          };
        });
        return next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const handleTrade = (type: 'BUY' | 'SELL') => {
    const currentPrice = prices[selectedAsset].price;
    const totalCost = currentPrice * tradeAmount;

    if (type === 'BUY') {
      if (balance < totalCost) {
        setLogs((prev) => [`[REJECTED]: Insufficient funds. Balance: $${balance.toFixed(2)}, Cost: $${totalCost.toFixed(2)}`, ...prev.slice(0, 7)]);
        return;
      }
      setBalance((b) => b - totalCost);
      setPortfolio((p) => {
        const existing = p[selectedAsset] || { units: 0, avgCost: 0 };
        const newUnits = existing.units + tradeAmount;
        const newAvgCost = (existing.units * existing.avgCost + totalCost) / newUnits;
        return { ...p, [selectedAsset]: { units: newUnits, avgCost: newAvgCost } };
      });
      setLogs((prev) => [
        `[TRADE ATOMIC EXECUTION]: BUY ${tradeAmount} ${selectedAsset} @ $${currentPrice.toLocaleString()} | Fee: $0.00 (Virtual Account)`,
        ...prev.slice(0, 7)
      ]);
      confetti({ particleCount: 25, spread: 45, origin: { y: 0.7 } });
    } else {
      const existing = portfolio[selectedAsset] || { units: 0, avgCost: 0 };
      if (existing.units < tradeAmount) {
        setLogs((prev) => [`[REJECTED]: Insufficient ${selectedAsset} holding (${existing.units}) to sell ${tradeAmount}`, ...prev.slice(0, 7)]);
        return;
      }
      const revenue = currentPrice * tradeAmount;
      const profit = (currentPrice - existing.avgCost) * tradeAmount;
      setBalance((b) => b + revenue);
      setPortfolio((p) => {
        const remUnits = existing.units - tradeAmount;
        return { ...p, [selectedAsset]: { units: remUnits, avgCost: remUnits > 0 ? existing.avgCost : 0 } };
      });
      setLogs((prev) => [
        `[TRADE ATOMIC EXECUTION]: SELL ${tradeAmount} ${selectedAsset} @ $${currentPrice.toLocaleString()} | Realized P&L: ${profit >= 0 ? '+' : ''}$${profit.toFixed(2)}`,
        ...prev.slice(0, 7)
      ]);
    }
  };

  const totalHoldingsValue = Object.entries(portfolio).reduce((acc, [sym, pos]) => {
    return acc + pos.units * (prices[sym]?.price || 0);
  }, 0);
  const totalNetWorth = balance + totalHoldingsValue;
  const netPnl = totalNetWorth - 100000;
  const netPnlPercent = (netPnl / 100000) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">MERN Real-Time Trading Engine Simulator</h3>
            <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              WS FEED LIVE
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Implements atomic MongoDB transactions, FIFO/Average Cost-basis accounting, and TradingView-style price stream.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-2xl border border-white/10">
          <div>
            <div className="text-[10px] uppercase font-mono text-zinc-400">Total Net Worth</div>
            <div className="text-lg font-mono font-bold text-white">${totalNetWorth.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          </div>
          <div className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-lg ${netPnl >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
            {netPnl >= 0 ? '+' : ''}${netPnl.toFixed(2)} ({netPnlPercent.toFixed(2)}%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-3">
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Live WebSocket Market Tickers</div>
          {(['BTC', 'ETH', 'SOL'] as const).map((sym) => {
            const data = prices[sym];
            const isSelected = selectedAsset === sym;
            const holding = portfolio[sym];
            return (
              <div
                key={sym}
                onClick={() => setSelectedAsset(sym)}
                className={`p-3.5 rounded-2xl cursor-pointer transition-all border ${
                  isSelected
                    ? 'bg-primary/15 border-primary shadow-glow-primary'
                    : 'bg-white/[0.03] border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-mono font-bold text-xs text-white">
                      {sym}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{sym}/USDT</div>
                      <div className="text-[11px] font-mono text-zinc-400">Holdings: {holding.units} {sym}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono font-bold text-sm text-white">${data.price.toLocaleString()}</div>
                    <div className={`text-[11px] font-mono flex items-center justify-end gap-0.5 ${data.change24h >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {data.change24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span>{data.change24h >= 0 ? '+' : ''}{data.change24h}%</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="p-3 rounded-2xl bg-black/40 border border-white/5 text-xs text-zinc-400">
            <span className="font-mono text-zinc-300">Virtual Cash Balance:</span> <strong className="text-white font-mono">${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-zinc-400 uppercase">Execute Atomic Order</span>
              <span className="text-xs font-mono text-primary font-bold">{selectedAsset} @ ${prices[selectedAsset].price.toLocaleString()}</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-mono text-zinc-400 block mb-1">Order Quantity ({selectedAsset})</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step={selectedAsset === 'BTC' ? '0.1' : '1'}
                    min="0.01"
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(Math.max(0.01, parseFloat(e.target.value) || 0))}
                    className="w-full bg-black/50 border border-white/15 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary"
                  />
                  <div className="flex gap-1">
                    {[0.5, 1, 5].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setTradeAmount(preset)}
                        className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-mono text-zinc-300"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-2.5 bg-white/[0.02] rounded-xl border border-white/5 space-y-1 text-xs font-mono">
                <div className="flex justify-between text-zinc-400">
                  <span>Est. Total Value:</span>
                  <span className="text-white font-semibold">${(prices[selectedAsset].price * tradeAmount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Accounting Basis:</span>
                  <span className="text-amber-400 font-mono">FIFO / Weighted Avg</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => handleTrade('BUY')}
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Buy {selectedAsset}</span>
            </button>

            <button
              onClick={() => handleTrade('SELL')}
              className="py-3 px-4 rounded-xl bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <TrendingDown className="w-4 h-4" />
              <span>Sell {selectedAsset}</span>
            </button>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-[11px] flex flex-col h-[280px]">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-primary" />
              <span>Engine Audit Logs</span>
            </div>
            <span className="text-[10px] text-zinc-500">Auto-scroll</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-1.5 py-2 pr-1 text-zinc-300">
            {logs.map((log, i) => (
              <div key={i} className="leading-relaxed border-l-2 border-primary/40 pl-2">
                {log.includes('BUY') ? (
                  <span className="text-emerald-400">{log}</span>
                ) : log.includes('SELL') ? (
                  <span className="text-amber-400">{log}</span>
                ) : log.includes('REJECTED') ? (
                  <span className="text-red-400">{log}</span>
                ) : (
                  <span className="text-zinc-400">{log}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// 2. HANDSHAKE OS: ZOMBIE PROCESS & CGROUP PIDS.MAX DEMO
// -------------------------------------------------------------------------------------------------
function ZombieCgroupDemo() {
  const [tasksMax] = useState(2048);
  const [currentPids, setCurrentPids] = useState(140);
  const [zombieCount, setZombieCount] = useState(0);
  const [handlerMode, setHandlerMode] = useState<'buggy' | 'patched'>('buggy');
  const [serviceStatus, setServiceStatus] = useState<'active' | 'degraded' | 'failed'>('active');
  const [logs, setLogs] = useState<string[]>([
    '[systemd]: supervisor.service started (PID 1042, TasksMax=2048, KillMode=control-group)',
    '[SIGCHLD]: Handler registered in supervisor daemon.',
    '[cgroup]: cgroup.procs monitored under /sys/fs/cgroup/system.slice/supervisor.service',
  ]);

  const triggerBurstLoad = () => {
    if (handlerMode === 'buggy') {
      // Coalescing bug: 500 workers exit in burst, only 1 reap occurs, 499 turn into zombies!
      const newZombies = zombieCount + 499;
      const newPidTotal = currentPids + 500;
      setZombieCount(newZombies);
      setCurrentPids(newPidTotal);

      if (newPidTotal >= tasksMax) {
        setServiceStatus('failed');
        setLogs((prev) => [
          `[CRITICAL ERROR]: fork() returned EAGAIN (Resource temporarily unavailable) — cgroup pids.max (2048) exceeded!`,
          `[systemd]: supervisor.service: Failed with result 'resources-limit'. Restarting in 100ms...`,
          `[SIGCHLD COALESCING]: 500 workers exited concurrently. Single waitpid() reaped only 1; 499 zombies leaked!`,
          ...prev.slice(0, 5),
        ]);
      } else {
        setServiceStatus('degraded');
        setLogs((prev) => [
          `[BURST EXIT]: 500 workers finished. Non-looped waitpid() caught 1 SIGCHLD, dropped remaining. Accumulated ${newZombies} zombies.`,
          `[cgroup status]: pids.current = ${newPidTotal} / ${tasksMax} (Zombies consuming ${((newZombies / newPidTotal) * 100).toFixed(1)}% of PIDs)`,
          ...prev.slice(0, 5),
        ]);
      }
    } else {
      // Patched WNOHANG reap loop
      setZombieCount(0);
      setCurrentPids((p) => Math.max(140, p - zombieCount));
      setServiceStatus('active');
      setLogs((prev) => [
        `[BURST EXIT]: 500 workers finished. while(waitpid(-1, &status, WNOHANG) > 0) reaped all 500 children cleanly!`,
        `[PASS]: Zero Z-state processes. cgroup pids.current restored to baseline (140 / 2048).`,
        ...prev.slice(0, 5),
      ]);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
    }
  };

  const applyPatchedLoop = () => {
    setHandlerMode('patched');
    setZombieCount(0);
    setCurrentPids(140);
    setServiceStatus('active');
    setLogs((prev) => [
      `[PATCH APPLIED]: SIGCHLD handler updated to async-safe WNOHANG loop.`,
      `[systemd update]: KillMode=control-group verified; double-fork orphan leaks eliminated.`,
      ...prev.slice(0, 5),
    ]);
  };

  const resetIncident = () => {
    setHandlerMode('buggy');
    setZombieCount(0);
    setCurrentPids(140);
    setServiceStatus('active');
    setLogs((prev) => [
      '[INCIDENT REPRODUCE]: Loaded synthetic buggy supervisor (single waitpid call).',
      ...prev.slice(0, 5),
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">Handshake Benchmark: Zombie-Process & cgroup pids.max Triage</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
              POSIX Signals & Linux SRE
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Demonstrates SIGCHLD signal coalescing, cgroup PID exhaustion, async-signal-safety, and orphan reparenting leaks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={triggerBurstLoad}
            className="px-4 py-2 bg-primary hover:bg-primary/90 active:scale-95 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-glow-primary flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Simulate 500 Worker Burst</span>
          </button>

          {handlerMode === 'buggy' ? (
            <button
              onClick={applyPatchedLoop}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Apply WNOHANG Loop Patch</span>
            </button>
          ) : (
            <button
              onClick={resetIncident}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 text-zinc-300 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Buggy State</span>
            </button>
          )}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase">cgroup pids.current / pids.max</div>
          <div className={`text-xl font-mono font-bold mt-1 ${currentPids >= tasksMax ? 'text-red-400' : 'text-white'}`}>
            {currentPids} / {tasksMax}
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${currentPids >= tasksMax ? 'bg-red-500' : 'bg-primary'}`}
              style={{ width: `${Math.min(100, (currentPids / tasksMax) * 100)}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase">Z-State (Zombie) PIDs</div>
          <div className={`text-xl font-mono font-bold mt-1 ${zombieCount > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {zombieCount} Zombies
          </div>
          <div className="text-[10px] text-zinc-500 mt-1">
            {zombieCount > 0 ? 'Un-reaped Child PIDs' : 'Zero Leaks ✓'}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase">SIGCHLD Handler Mode</div>
          <div className={`text-sm font-mono font-bold mt-2 ${handlerMode === 'patched' ? 'text-emerald-400' : 'text-amber-400'}`}>
            {handlerMode === 'patched' ? 'while(waitpid(..., WNOHANG))' : 'waitpid() [Single Call Bug]'}
          </div>
          <div className="text-[10px] text-zinc-500 mt-0.5">
            {handlerMode === 'patched' ? 'Async-Signal-Safe ✓' : 'Coalescing Vulnerable ⚠'}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
          <div className="text-[10px] font-mono text-zinc-400 uppercase">systemd Unit Health</div>
          <div className={`text-sm font-mono font-bold mt-2 ${serviceStatus === 'failed' ? 'text-red-400' : serviceStatus === 'degraded' ? 'text-amber-400' : 'text-emerald-400'}`}>
            {serviceStatus === 'failed' ? 'FAILED (fork: EAGAIN)' : serviceStatus === 'degraded' ? 'DEGRADED (PID High)' : 'ACTIVE (Running)'}
          </div>
          <div className="text-[10px] text-zinc-500 mt-0.5">
            KillMode=control-group
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="p-4 rounded-2xl bg-black/70 border border-white/10 font-mono text-[11px] space-y-1.5">
        <div className="text-zinc-500 uppercase text-[10px] pb-1 border-b border-white/5 flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-primary" />
          <span>systemd Journalctl & /proc/&lt;pid&gt;/status Live Trace</span>
        </div>
        {logs.map((log, i) => (
          <div key={i} className={`pl-2 border-l-2 ${log.includes('CRITICAL') || log.includes('FAILED') ? 'border-red-500 text-red-400' : log.includes('PASS') || log.includes('PATCH') ? 'border-emerald-400 text-emerald-300' : 'border-zinc-700 text-zinc-400'}`}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// 3. RAFT CONSENSUS DEMO
// -------------------------------------------------------------------------------------------------
function RaftConsensusDemo() {
  const [nodes, setNodes] = useState<{ id: number; role: 'Leader' | 'Follower' | 'Candidate' | 'Dead'; term: number; votes: number }[]>([
    { id: 1, role: 'Leader', term: 4, votes: 5 },
    { id: 2, role: 'Follower', term: 4, votes: 0 },
    { id: 3, role: 'Follower', term: 4, votes: 0 },
    { id: 4, role: 'Follower', term: 4, votes: 0 },
    { id: 5, role: 'Follower', term: 4, votes: 0 },
  ]);

  const [electionLogs, setElectionLogs] = useState<string[]>([
    '[Raft Init]: Cluster topology initialized across 5 nodes.',
    '[Leader Heartbeat]: Node 1 broadcast AppendEntries RPC to Nodes [2,3,4,5] (RTT: 4ms).',
    '[Erasure Coding]: Reed-Solomon 3+2 active. Cluster can tolerate 2 concurrent node failures.',
  ]);

  const [electionInProgress, setElectionInProgress] = useState(false);

  const crashLeader = () => {
    if (electionInProgress) return;
    const currentLeader = nodes.find((n) => n.role === 'Leader');
    if (!currentLeader) return;

    setElectionInProgress(true);
    const crashedId = currentLeader.id;

    setNodes((prev) =>
      prev.map((n) => (n.id === crashedId ? { ...n, role: 'Dead', votes: 0 } : n))
    );

    setElectionLogs((prev) => [
      `[CHAOS INJECTION]: Node ${crashedId} (Leader) crashed! Heartbeat stream timed out (>150ms).`,
      ...prev.slice(0, 6),
    ]);

    setTimeout(() => {
      const surviving = nodes.filter((n) => n.id !== crashedId);
      const candidate = surviving[0];
      const newTerm = candidate.term + 1;

      setNodes((prev) =>
        prev.map((n) =>
          n.id === candidate.id
            ? { ...n, role: 'Candidate', term: newTerm, votes: 1 }
            : n.id === crashedId
            ? n
            : { ...n, term: newTerm }
        )
      );

      setElectionLogs((prev) => [
        `[ELECTION]: Node ${candidate.id} declared candidacy for Term ${newTerm}. RequestVote RPC broadcasted.`,
        ...prev.slice(0, 6),
      ]);

      setTimeout(() => {
        setNodes((prev) =>
          prev.map((n) =>
            n.id === candidate.id
              ? { ...n, role: 'Leader', votes: 4 }
              : n.id === crashedId
              ? n
              : { ...n, role: 'Follower' }
          )
        );

        setElectionLogs((prev) => [
          `[QUORUM ACHIEVED]: Node ${candidate.id} won election with 4/4 votes in <380ms! New Leader established.`,
          `[Reed-Solomon]: 4/5 nodes online. Shard reconstruction successful with zero data loss.`,
          ...prev.slice(0, 6),
        ]);

        setElectionInProgress(false);
        confetti({ particleCount: 20, spread: 50, origin: { y: 0.6 } });
      }, 500);
    }, 450);
  };

  const recoverCluster = () => {
    setNodes([
      { id: 1, role: 'Follower', term: 5, votes: 0 },
      { id: 2, role: 'Leader', term: 5, votes: 5 },
      { id: 3, role: 'Follower', term: 5, votes: 0 },
      { id: 4, role: 'Follower', term: 5, votes: 0 },
      { id: 5, role: 'Follower', term: 5, votes: 0 },
    ]);
    setElectionLogs((prev) => [
      '[CLUSTER HEALED]: All 5 nodes synchronized with Write-Ahead Log (WAL). Replication lag: 0ms.',
      ...prev.slice(0, 6),
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">DistributedFS: Raft Consensus Cluster (Rust)</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Reed-Solomon (3 Data + 2 Parity)
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Fault-tolerant distributed file system with automatic leader election in &lt;500ms and gRPC bidirectional streaming.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={crashLeader}
            disabled={electionInProgress || !nodes.some((n) => n.role === 'Leader')}
            className="px-4 py-2 bg-red-600/90 hover:bg-red-600 active:scale-95 disabled:opacity-50 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-md flex items-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Crash Current Leader</span>
          </button>

          <button
            onClick={recoverCluster}
            className="px-4 py-2 bg-white/10 hover:bg-white/15 active:scale-95 text-zinc-200 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset 5 Nodes</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {nodes.map((node) => {
          const isLeader = node.role === 'Leader';
          const isDead = node.role === 'Dead';
          const isCandidate = node.role === 'Candidate';

          return (
            <div
              key={node.id}
              className={`p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                isLeader
                  ? 'bg-primary/20 border-primary shadow-glow-primary scale-105'
                  : isDead
                  ? 'bg-red-950/20 border-red-500/40 opacity-70'
                  : isCandidate
                  ? 'bg-amber-500/20 border-amber-500/60 animate-pulse'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-zinc-300">Node #{node.id}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                  isLeader
                    ? 'bg-primary text-white'
                    : isDead
                    ? 'bg-red-500/20 text-red-400'
                    : isCandidate
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-white/10 text-zinc-400'
                }`}>
                  {node.role}
                </span>
              </div>

              <div className="space-y-1 text-[11px] font-mono text-zinc-400">
                <div className="flex justify-between">
                  <span>Term:</span>
                  <span className="text-white font-bold">{node.term}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className={isDead ? 'text-red-400' : 'text-emerald-400'}>
                    {isDead ? 'Offline' : 'Healthy'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Heartbeat:</span>
                  <span className="text-zinc-300">{isDead ? '0ms' : '<4ms'}</span>
                </div>
              </div>

              {isLeader && (
                <div className="mt-3 pt-2 border-t border-primary/30 flex items-center justify-center gap-1 text-[10px] font-mono text-primary font-bold">
                  <Activity className="w-3 h-3 animate-spin" />
                  <span>STREAMING WAL LOGS</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-4 rounded-2xl bg-black/60 border border-white/10 font-mono text-[11px] space-y-1.5">
        <div className="text-zinc-500 uppercase text-[10px] pb-1 border-b border-white/5">
          Raft Log Stream & Prometheus Failover Metrics
        </div>
        {electionLogs.map((log, i) => (
          <div key={i} className={`pl-2 border-l-2 ${log.includes('QUORUM') ? 'border-emerald-400 text-emerald-300' : log.includes('CHAOS') ? 'border-red-400 text-red-400' : log.includes('ELECTION') ? 'border-amber-400 text-amber-300' : 'border-zinc-700 text-zinc-400'}`}>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// 4. HANDSHAKE ML: COVARIANCE WHITENING & RANK TRUNCATION DEMO
// -------------------------------------------------------------------------------------------------
function WhiteningMlDemo() {
  const [epsRank, setEpsRank] = useState(0.01);
  const [eigenvalues] = useState([4.82, 2.15, 1.04, 0.42, 0.008, 0.002]);
  const [whitened, setWhitened] = useState(false);

  const retainedComponents = eigenvalues.filter((ev) => ev >= epsRank).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">Handshake ML Benchmark: Rank-Truncated Vector Whitening</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
              Unsupervised Representation Learning
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Restores isotropic embedding distributions by discarding near-null eigenvectors (lambda &lt; eps_rank) before inverse scaling.
          </p>
        </div>

        <button
          onClick={() => {
            setWhitened(!whitened);
            confetti({ particleCount: 20, spread: 45, origin: { y: 0.6 } });
          }}
          className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-glow-primary flex items-center gap-2"
        >
          <Search className="w-3.5 h-3.5" />
          <span>{whitened ? 'Re-Run Eigendecomposition' : 'Execute Whitening Transform'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
          <div className="text-xs font-mono text-zinc-400 uppercase">Eigendecomposition Spectrum</div>
          <div className="space-y-1.5 font-mono text-xs">
            {eigenvalues.map((ev, i) => (
              <div key={i} className="flex justify-between items-center p-1.5 rounded-lg bg-black/40 border border-white/5">
                <span className="text-zinc-400">λ_{i+1}:</span>
                <span className={`font-bold ${ev < epsRank ? 'text-red-400 line-through' : 'text-emerald-400'}`}>
                  {ev.toFixed(4)} {ev < epsRank ? '(Discarded)' : '(Retained)'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
          <div className="text-xs font-mono text-zinc-400 uppercase">Mathematical Invariants</div>
          <div className="p-3 bg-black/50 rounded-xl font-mono text-xs text-purple-300 space-y-1.5 border border-white/5">
            <div>W = diag(1/√(λ + 1e-6)) · Vᵀ</div>
            <div className="text-zinc-400">Covariance: Biased (N) Estimator</div>
            <div className="text-emerald-400 font-bold">Retained Dimensions: {retainedComponents}/6</div>
          </div>
          <div className="text-[11px] text-zinc-400">
            Prevents noise blow-up by dropping sub-threshold eigenvalues before inversion.
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
          <div className="text-xs font-mono text-zinc-400 uppercase">Evaluation Metrics (Cosine Space)</div>
          <div className="grid grid-cols-2 gap-2 text-center font-mono">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5">
              <div className="text-[10px] text-zinc-500">Davies-Bouldin</div>
              <div className="text-base font-bold text-primary mt-0.5">0.6842</div>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5">
              <div className="text-[10px] text-zinc-500">Silhouette Score</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">0.8219</div>
            </div>
          </div>
          <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Exact-Match Report Schema Verified ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------------------------------------------
// 5. VSAM KSDS & EBCDIC TO RUST DECODER
// -------------------------------------------------------------------------------------------------
function VsamDecoderDemo() {
  const [selectedRecord, setSelectedRecord] = useState<'policy1' | 'policy2' | 'policy3'>('policy1');

  const records = {
    policy1: {
      ebcdicHex: 'D7 D6 D3 F0 F0 F1 00 00 25 0C 40 40 40',
      policyNo: 'POL001',
      ebcdicString: 'POL001',
      comp3Hex: '00 00 25 0C',
      decodedAmount: '$250.00',
      ciChecksum: '0x8F3A29B1',
      rustStruct: `pub struct PolicyRecord {
    pub policy_id: String,      // "POL001"
    pub coverage_cents: u64,    // 25000 (decoded from COMP-3)
    pub checksum_crc32: u32,    // 0x8F3A29B1
    pub volume_id: u8,          // Volume 1/3
}`,
    },
    policy2: {
      ebcdicHex: 'D7 D6 D3 F0 F0 F2 00 12 50 0C 40 40 40',
      policyNo: 'POL002',
      ebcdicString: 'POL002',
      comp3Hex: '00 12 50 0C',
      decodedAmount: '$1,250.00',
      ciChecksum: '0x4D12EF90',
      rustStruct: `pub struct PolicyRecord {
    pub policy_id: String,      // "POL002"
    pub coverage_cents: u64,    // 125000 (decoded from COMP-3)
    pub checksum_crc32: u32,    // 0x4D12EF90
    pub volume_id: u8,          // Volume 2/3
}`,
    },
    policy3: {
      ebcdicHex: 'D7 D6 D3 F0 F0 F3 01 00 00 0C 40 40 40',
      policyNo: 'POL003',
      ebcdicString: 'POL003',
      comp3Hex: '01 00 00 0C',
      decodedAmount: '$10,000.00',
      ciChecksum: '0x99AA72D4',
      rustStruct: `pub struct PolicyRecord {
    pub policy_id: String,      // "POL003"
    pub coverage_cents: u64,    // 1000000 (decoded from COMP-3)
    pub checksum_crc32: u32,    // 0x99AA72D4
    pub volume_id: u8,          // Volume 3/3
}`,
    },
  };

  const current = records[selectedRecord];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-white">VSAM KSDS Mainframe Decoder & AI Benchmark</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              461-line PyTest Cryptographic Suite
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Translates binary COBOL (IBM037 EBCDIC codepage & COMP-3 packed decimals) into idiomatic Rust BTreeMaps.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(['policy1', 'policy2', 'policy3'] as const).map((key, i) => (
            <button
              key={key}
              onClick={() => setSelectedRecord(key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                selectedRecord === key
                  ? 'bg-primary text-white shadow-glow-primary font-bold'
                  : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              Sample #{i + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
            <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">1</span>
            <span>Raw IBM EBCDIC Hex Buffer</span>
          </div>
          <div className="p-3 bg-black/50 rounded-xl font-mono text-xs text-amber-300 break-all border border-white/5">
            {current.ebcdicHex}
          </div>
          <div className="text-[11px] text-zinc-400">
            Codepage: <strong className="text-zinc-200">IBM037/IBM500</strong>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
            <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">2</span>
            <span>COMP-3 Nibble Unpacker</span>
          </div>
          <div className="p-3 bg-black/50 rounded-xl font-mono text-xs text-cyan-300 border border-white/5">
            <div>Nibbles: {current.comp3Hex}</div>
            <div className="text-emerald-400 font-bold mt-1">Decoded: {current.decodedAmount}</div>
          </div>
          <div className="text-[11px] text-zinc-400">
            CRC-32 Checksum: <strong className="text-zinc-200">{current.ciChecksum}</strong>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">3</span>
            <span>Rust Typed Output Struct</span>
          </div>
          <pre className="p-2.5 bg-black/70 rounded-xl font-mono text-[10px] text-zinc-300 overflow-x-auto border border-white/5">
            {current.rustStruct}
          </pre>
        </div>
      </div>
    </div>
  );
}
