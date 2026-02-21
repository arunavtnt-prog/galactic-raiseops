import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- UTILITY COMPONENTS ---

const MagneticButton = ({ children, className = '', variant = 'primary', ...props }) => {
  const isPrimary = variant === 'primary';
  return (
    <button
      className={`relative overflow-hidden group px-6 py-3 font-bold tracking-tight rounded-[2rem] transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-105 hover:-translate-y-[1px] flex items-center justify-center gap-2 ${isPrimary
        ? 'bg-[#E63B2E] text-white border border-[#E63B2E]'
        : 'bg-transparent text-[#111111] border border-[#111111]'
        } ${className}`}
      {...props}
    >
      <span className="btn-magnetic-layer" style={{ background: isPrimary ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.05)' }}></span>
      <div className="relative z-10 flex items-center gap-2">{children}</div>
    </button>
  );
};

// --- MAIN COMPONENTS ---

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl transition-all duration-300"
    >
      <div className="bg-[#E8E4DD]/70 backdrop-blur-xl px-6 py-4 rounded-[2rem] flex items-center justify-between border border-[#111111]/10 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-2">
          <span className="font-heading font-bold tracking-tighter text-xl text-[#111111]">RaiseOps</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest text-[#111111]/70">
          <a href="#features" className="hover:text-[#111111] transition-colors">Architecture</a>
          <a href="#protocol" className="hover:text-[#111111] transition-colors">Protocol</a>
          <a href="#pricing" className="hover:text-[#111111] transition-colors">Deployment</a>
        </nav>
        <MagneticButton variant="primary" className="py-2 px-5 text-sm">
          Initialize <ArrowRight size={16} />
        </MagneticButton>
      </div>
    </header>
  );
};

const Hero = () => {
  const heroRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const btnsRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        [text1Ref.current, text2Ref.current, btnsRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.2
        }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full min-h-[700px] flex items-end pb-24 px-6 md:px-12 bg-[#111111] overflow-hidden">
      {/* Background Image & Gradient */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-60 mix-blend-luminosity"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2670&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#111111] via-[#111111]/80 to-transparent" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col md:w-2/3 items-start text-left">
        <h1 className="flex flex-col gap-2 mb-8">
          <span ref={text1Ref} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#E8E4DD] uppercase">
            Target investors the
          </span>
          <span ref={text2Ref} className="text-drama text-6xl md:text-8xl lg:text-9xl text-[#E63B2E] tracking-tighter leading-[0.85] py-2">
            System way.
          </span>
        </h1>

        <div ref={btnsRef} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-4">
          <MagneticButton variant="primary" className="w-full sm:w-auto !py-4 !px-8 text-lg">
            Start fundraising campaign <ArrowRight size={20} />
          </MagneticButton>
          <MagneticButton variant="secondary" className="w-full sm:w-auto !py-4 !px-8 text-lg !text-[#E8E4DD] !border-[#E8E4DD] hover:!bg-[#E8E4DD]/10">
            Request demo
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};


// --- FEATURE COMPONENTS ---

const ShufflerCard = () => {
  const [cards, setCards] = useState([
    { id: 1, label: 'Structured Scoring Engine', value: '98.4%', highlight: true },
    { id: 2, label: 'Actual Compatibility Match', value: '87.2%', highlight: false },
    { id: 3, label: 'Keyword Overlap Analysis', value: 'System Ignored', highlight: false },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newArray = [...prev];
        newArray.unshift(newArray.pop());
        return newArray;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-64 w-full bg-[#E8E4DD] rounded-[2rem] border border-[#111111]/20 p-6 overflow-hidden flex flex-col items-center justify-center">
      <h3 className="absolute top-6 left-6 font-heading font-bold text-lg uppercase">Thesis Matcher</h3>
      <div className="relative w-full max-w-[240px] h-32 mt-8">
        {cards.map((card, index) => {
          const isTop = index === 0;
          return (
            <div
              key={card.id}
              className={`absolute top-0 left-0 w-full p-4 rounded-xl border border-[#111111] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-sm`}
              style={{
                transform: `translateY(${index * 12}px) scale(${1 - index * 0.05})`,
                zIndex: 3 - index,
                opacity: 1 - index * 0.3,
                backgroundColor: card.highlight ? '#E63B2E' : '#F5F3EE',
                color: card.highlight ? '#E8E4DD' : '#111111'
              }}
            >
              <div className="text-xs font-mono mb-2 opacity-80">{card.label}</div>
              <div className="font-heading font-bold text-xl">{card.value}</div>
            </div>
          )
        })}
      </div>
      <p className="absolute bottom-6 left-6 right-6 text-sm text-[#111111]/70 font-mono leading-relaxed">
        Ranks investors by actual compatibility, not generic overlap.
      </p>
    </div>
  );
};

const TypewriterCard = () => {
  const text = 'CONVERT(founder_submission) => [email_format, dm_format, intro_format, blurb_format];';
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed(prev => prev + text[index]);
        setIndex(index + 1);
      }, 60);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setDisplayed('');
        setIndex(0);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <div className="relative h-64 w-full bg-[#E8E4DD] rounded-[2rem] border border-[#111111]/20 p-6 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-heading font-bold text-lg uppercase">Pitch Automation</h3>
        <div className="flex items-center gap-2 text-xs font-mono text-[#E63B2E]">
          <span className="w-2 h-2 rounded-full bg-[#E63B2E] animate-pulse"></span>
          LIVE REWRITE
        </div>
      </div>

      <div className="flex-1 bg-[#111111] rounded-xl p-4 text-[#E8E4DD] font-mono text-sm leading-relaxed overflow-hidden relative shadow-inner">
        <span>{displayed}</span>
        <span className="w-2 h-[1em] inline-block bg-[#E63B2E] ml-1 align-middle animate-pulse"></span>
      </div>
      <p className="mt-4 text-sm text-[#111111]/70 font-mono">
        Convert one submission into investor-specific formats instantly.
      </p>
    </div>
  );
};

const SchedulerCard = () => {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const cursorRef = useRef(null);
  const [activeDay, setActiveDay] = useState(3); // Wednesday active
  const btnRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

      // Move to Wednesday
      tl.to(cursorRef.current, { x: 120, y: 15, duration: 1, ease: "power2.inOut" })
        // Click (scale down)
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        // Activate day
        .call(() => setActiveDay(3))
        // Release click
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        // Move to save button
        .to(cursorRef.current, { x: 180, y: 90, duration: 0.8, ease: "power2.inOut", delay: 0.5 })
        // Click save
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to(btnRef.current, { scale: 0.95, backgroundColor: "#E63B2E", color: "#FFF", duration: 0.1 }, "<")
        // Release
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(btnRef.current, { scale: 1, duration: 0.1 }, "<")
        // Fade out cursor, reset to start
        .to(cursorRef.current, { opacity: 0, duration: 0.3, delay: 0.5 })
        .set(cursorRef.current, { x: 0, y: 0, opacity: 1 })
        .call(() => setActiveDay(-1));

    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative h-64 w-full bg-[#E8E4DD] rounded-[2rem] border border-[#111111]/20 p-6 flex flex-col group cursor-default">
      <h3 className="font-heading font-bold text-lg uppercase mb-6">Managed Outreach</h3>

      <div className="relative flex-1 w-full max-w-[280px] mx-auto">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {days.map((d, i) => (
            <div key={i} className={`h-8 rounded flex items-center justify-center font-mono text-xs transition-colors duration-300 border border-[#111111]/10 ${activeDay === i ? 'bg-[#E63B2E] text-white border-[#E63B2E]' : 'bg-[#F5F3EE] text-[#111111]'}`}>
              {d}
            </div>
          ))}
        </div>

        <div className="flex justify-end pr-2">
          <div ref={btnRef} className="px-3 py-1 border border-[#111111] rounded text-xs font-mono transition-colors">
            Sequenced Send
          </div>
        </div>

        {/* Animated Cursor */}
        <div ref={cursorRef} className="absolute top-0 left-0 w-6 h-6 z-10 pointer-events-none drop-shadow-md">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 3.21V20.8C5.5 21.45 6.27 21.8 6.75 21.36L11.43 17.13C11.66 16.92 11.96 16.8 12.27 16.8H18.5C19.16 16.8 19.5 16.03 19.04 15.55L5.5 3.21Z" fill="#111111" />
          </svg>
        </div>
      </div>

      <p className="mt-4 text-sm text-[#111111]/70 font-mono">
        Sequenced sending, logic routing, reply tracking, & analytics.
      </p>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className="w-full py-32 px-6 md:px-12 bg-[#F5F3EE]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ShufflerCard />
          <TypewriterCard />
          <SchedulerCard />
        </div>
      </div>
    </section>
  );
};


const Philosophy = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-40 px-6 md:px-12 bg-[#111111] overflow-hidden flex items-center justify-center min-h-[80vh]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10 mix-blend-luminosity parallax-bg"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2670&auto=format&fit=crop')", transform: 'translateY(0)' }}
      />
      <div ref={textRef} className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        <p className="font-mono text-[#E8E4DD]/70 text-lg md:text-xl uppercase tracking-widest mb-8">
          Most fundraising focuses on: manual spreadsheets.
        </p>
        <h2 className="text-drama text-[#E8E4DD] text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter">
          We focus on: <span className="text-[#E63B2E]">automated</span> precision <span className="text-[#E63B2E]">outreach</span>.
        </h2>
      </div>
    </section>
  );
};

const ProtocolCard = ({ step, title, description, animationContent, index }) => {
  return (
    <div className="protocol-card min-h-screen w-full flex items-center justify-center p-6 md:p-12 sticky top-0" style={{ zIndex: index }}>
      <div className="w-full max-w-6xl h-[80vh] bg-[#E8E4DD] rounded-[3rem] border border-[#111111]/20 p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center justify-between shadow-2xl relative overflow-hidden">
        {/* Content */}
        <div className="flex-1 flex flex-col justify-center max-w-xl z-20">
          <span className="font-mono text-[#E63B2E] text-xl font-bold mb-6">STEP // 0{step}</span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight mb-6 text-[#111111] uppercase leading-none">{title}</h2>
          <p className="font-mono text-[#111111]/80 text-lg leading-relaxed">{description}</p>
        </div>

        {/* Animation Area */}
        <div className="flex-1 w-full h-full min-h-[300px] flex items-center justify-center relative z-10">
          {animationContent}
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-8 right-8 font-mono text-[10px] text-[#111111]/30 uppercase tracking-widest rotate-90 origin-bottom-right">
          PROTOCOL_SYS_v1.0
        </div>
      </div>
    </div>
  );
};

const ProtocolSection = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      cards.forEach((card, i) => {
        if (i !== cards.length - 1) {
          gsap.to(card.querySelector('.max-w-6xl'), {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(10px)',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="protocol" className="relative w-full bg-[#F5F3EE] pb-32">
      <ProtocolCard
        index={1}
        step={1}
        title="System Setup"
        description="Ingest foundation model data: pitch decks, historical metrics, and founder profiles into the engine."
        animationContent={
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-[#111111] border-dashed rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute w-48 h-48 border border-[#111111]/30 rounded-full animate-[spin_7s_linear_infinite_reverse]" />
            <div className="w-8 h-8 bg-[#E63B2E] rounded-sm animate-pulse" />
          </div>
        }
      />
      <ProtocolCard
        index={2}
        step={2}
        title="Target Scoring"
        description="Algorithms map your thesis against 10M+ investor data points to construct a high-probability target matrix."
        animationContent={
          <div className="relative w-full h-64 border border-[#111111]/20 bg-[#111111]/5 rounded overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#111111 1px, transparent 1px), linear-gradient(90deg, #111111 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-[#E63B2E] shadow-[0_0_15px_#E63B2E] animate-[scan_3s_ease-in-out_infinite_alternate]" style={{ animationName: 'scanner' }} />
            <style>{`@keyframes scanner { from { transform: translateX(0); } to { transform: translateX(100%); } }`}</style>
          </div>
        }
      />
      <ProtocolCard
        index={3}
        step={3}
        title="Execution Routing"
        description="Deploy automated, multi-channel outreach sequenced for maximum conversion and tracked in real-time."
        animationContent={
          <div className="relative w-full h-32 flex items-center">
            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
              <path
                d="M 0 50 Q 50 10 100 50 T 200 50 T 300 50 T 400 50"
                fill="none"
                stroke="#111111"
                strokeWidth="2"
                className="opacity-20"
              />
              <path
                d="M 0 50 Q 50 10 100 50 T 200 50 T 300 50 T 400 50"
                fill="none"
                stroke="#E63B2E"
                strokeWidth="4"
                strokeDasharray="400"
                strokeDashoffset="400"
                className="animate-[dash_3s_linear_infinite]"
              />
              <style>{`@keyframes dash { to { stroke-dashoffset: 0; } }`}</style>
            </svg>
          </div>
        }
      />
    </section>
  );
};


const ActionSection = () => {
  return (
    <section className="relative w-full py-40 px-6 md:px-12 bg-[#E63B2E] flex flex-col items-center justify-center text-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center z-10">
        <h2 className="text-drama text-[#E8E4DD] text-6xl md:text-8xl mb-8 tracking-tighter leading-[0.9]">
          Initialize System.
        </h2>
        <p className="font-mono text-[#E8E4DD]/90 text-lg md:text-xl mb-12 max-w-2xl">
          Fundraising is an engineering problem. Deploy the infrastructure to solve it today.
        </p>
        <MagneticButton variant="primary" className="!bg-[#111111] !text-[#E8E4DD] !border-[#111111] hover:!bg-[#111111] text-xl !py-5 !px-10">
          Deploy Infrastructure <ArrowRight size={24} />
        </MagneticButton>
      </div>
      {/* Decorative Background grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#111111 2px, transparent 2px), linear-gradient(90deg, #111111 2px, transparent 2px)', backgroundSize: '100px 100px' }} />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-[#111111] pt-32 pb-12 px-6 md:px-12 rounded-t-[4rem] -mt-[4rem] relative z-20 text-[#E8E4DD]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="md:col-span-2 flex flex-col items-start">
          <span className="font-heading font-bold tracking-tighter text-3xl mb-4">RaiseOps</span>
          <p className="font-mono text-[#E8E4DD]/60 max-w-sm mb-8 text-sm">
            Automated investor targeting and outreach infrastructure for startup fundraising. Precision over volume.
          </p>
          <div className="flex items-center gap-3 bg-[#E8E4DD]/5 px-4 py-2 rounded border border-[#E8E4DD]/10">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-mono text-xs tracking-widest uppercase">System Operational</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-heading font-bold uppercase tracking-widest text-[#E8E4DD]/50 text-sm mb-2">Architecture</h4>
          <a href="#" className="font-mono text-sm hover:text-[#E63B2E] transition-colors">Targeting Engine</a>
          <a href="#" className="font-mono text-sm hover:text-[#E63B2E] transition-colors">Pitch Automation</a>
          <a href="#" className="font-mono text-sm hover:text-[#E63B2E] transition-colors">Outreach Router</a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-heading font-bold uppercase tracking-widest text-[#E8E4DD]/50 text-sm mb-2">Legal</h4>
          <a href="#" className="font-mono text-sm hover:text-[#E63B2E] transition-colors">Terms of Service</a>
          <a href="#" className="font-mono text-sm hover:text-[#E63B2E] transition-colors">Privacy Policy</a>
          <a href="#" className="font-mono text-sm hover:text-[#E63B2E] transition-colors">Data Processing</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-[#E8E4DD]/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[#E8E4DD]/40 text-xs text-center md:text-left">
          © 2026 RaiseOps. All logic strictly enforced.
        </p>
        <div className="font-mono text-[#E8E4DD]/40 text-[10px] tracking-widest uppercase flex gap-4">
          <span>V 1.0.0</span>
          <span>ENV_PROD</span>
        </div>
      </div>
    </footer>
  );
};


function App() {
  return (
    <div className="min-h-screen relative w-full text-[var(--color-brand-dark)] bg-transparent">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <ProtocolSection />
      <ActionSection />
      <Footer />
    </div>
  );
}

export default App;
