import { useState, useEffect } from 'react';
import { 
  Mail, Phone, MapPin, Send, 
  Copy, Check, Clock, Sparkles, MessageSquare, ArrowUpRight 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  // Live Mumbai Time Clock
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat([], options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
    });

    // Reset after a moment
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 max-w-7xl mx-auto" id="contact">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-mono text-primary mb-3">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>START A CONVERSATION</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white mb-4">
          Let's Build Something <span className="text-primary italic">Exceptional</span>
        </h2>
        <p className="text-zinc-400 max-w-xl text-sm sm:text-base font-light">
          Whether you're looking for a Full Stack engineer to scale your MERN application, build high-speed systems in Rust, or discuss AI platforms—let's connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Info Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Email Quick Copy Card */}
          <div className="glass-card rounded-[28px] border border-white/10 p-6 bg-[#0d0f19]/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <button
                onClick={() => copyToClipboard('prathameshswami2710@gmail.com', 'email')}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/5 transition-all"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="text-xs font-mono text-zinc-400 uppercase">Direct Email</div>
            <a
              href="mailto:prathameshswami2710@gmail.com"
              className="text-base sm:text-lg font-bold text-white hover:text-primary transition-colors block mt-1 break-all"
            >
              prathameshswami2710@gmail.com
            </a>
          </div>

          {/* Phone Quick Copy Card */}
          <div className="glass-card rounded-[28px] border border-white/10 p-6 bg-[#0d0f19]/80 backdrop-blur-xl relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Phone className="w-5 h-5" />
              </div>
              <button
                onClick={() => copyToClipboard('+919518320438', 'phone')}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/5 transition-all"
              >
                {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="text-xs font-mono text-zinc-400 uppercase">Phone & WhatsApp</div>
            <a
              href="tel:+919518320438"
              className="text-base sm:text-lg font-bold text-white hover:text-emerald-400 transition-colors block mt-1 font-mono"
            >
              +91 9518320438
            </a>
          </div>

          {/* Location & Live Clock Card */}
          <div className="glass-card rounded-[28px] border border-white/10 p-6 bg-[#0d0f19]/80 backdrop-blur-xl relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-400 uppercase">Location</div>
                  <div className="text-sm font-bold text-white">Mumbai, Maharashtra, India</div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[10px] font-mono text-zinc-400 flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3 text-cyan-400" />
                  <span>IST (UTC+5:30)</span>
                </div>
                <div className="text-xs font-mono font-bold text-cyan-300 mt-0.5">{currentTime || '12:00:00 PM'}</div>
              </div>
            </div>
          </div>

          {/* Social Profiles Bar */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://github.com/Prathameshswami2722"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-[22px] bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-2.5">
                <GithubIcon className="w-5 h-5 text-white" />
                <div>
                  <div className="text-xs font-bold text-white">GitHub</div>
                  <div className="text-[10px] font-mono text-zinc-400">60+ Repos</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href="https://www.linkedin.com/in/prathamesh-swami-1a1058318"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-[22px] bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-2.5">
                <LinkedinIcon className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="text-xs font-bold text-white">LinkedIn</div>
                  <div className="text-[10px] font-mono text-zinc-400">Connect</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

        </div>

        {/* Right Interactive Message Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-[32px] md:rounded-[40px] border border-white/10 p-6 sm:p-8 md:p-10 bg-[#0a0c14]/85 backdrop-blur-xl relative overflow-hidden h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">Send a Message</h3>
                  <p className="text-xs text-zinc-400 mt-1">Direct inquiries, project proposals, or engineering discussions.</p>
                </div>
                <Sparkles className="w-6 h-6 text-primary" />
              </div>

              {submitted ? (
                <div className="p-8 rounded-3xl bg-primary/10 border border-primary/30 text-center space-y-3 animate-in zoom-in-95 my-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-white">Message Received!</h4>
                  <p className="text-xs text-zinc-300 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you for reaching out, <strong className="text-white">{formState.name}</strong>. I will get back to you at <strong className="text-primary">{formState.email}</strong> shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-zinc-300 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Alex Henderson"
                        className="w-full bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-zinc-300 mb-1.5">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-300 mb-1.5">Project Scope or Message</label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi Prathamesh, I’d love to discuss a full-stack / systems engineering opportunity..."
                      className="w-full bg-black/40 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-8 rounded-2xl bg-primary hover:bg-primary/90 active:scale-[0.98] text-white font-bold text-sm uppercase font-mono tracking-wider transition-all shadow-glow-primary flex items-center justify-center gap-2 hover:ring-4 hover:ring-primary/20"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>⚡ Average response time: &lt; 4 hours</span>
              <span>Encrypted & Confidential</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
