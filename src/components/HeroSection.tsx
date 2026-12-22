import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Globe2, FileCheck2, ClipboardList, Landmark, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';

const HeroSection = () => {
  const stages = [
    { icon: MapPin, title: 'Define scope', detail: 'Activity · market · operating model' },
    { icon: ClipboardList, title: 'Map obligations', detail: 'Source-linked requirements and gaps' },
    { icon: FileCheck2, title: 'Prepare evidence', detail: 'Documents, controls and ownership' },
    { icon: ShieldCheck, title: 'Maintain readiness', detail: 'Review cadence and change response' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-dark" />
      
      {/* Subtle radial glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-30"
        style={{ background: 'radial-gradient(ellipse at center, hsl(40 80% 55% / 0.1) 0%, transparent 70%)' }}
      />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-28 pb-20">
        <div className="grid lg:grid-cols-[1.05fr_.95fr] gap-14 xl:gap-20 items-center max-w-7xl mx-auto">
          <div className="text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-5 animate-fade-in">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground font-medium">Africa-focused · Expert-led · Source-aware</span>
          </div>

          <div className="mb-6 animate-fade-in animation-delay-50">
            <img 
              src={logo} 
              alt="WEB TATU HUB Logo" 
              className="w-36 h-36 md:w-44 md:h-44 mx-auto lg:mx-0 rounded-3xl object-contain shadow-2xl ring-2 ring-primary/30"
            />
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.08] mb-6 animate-fade-in animation-delay-100">
            Regulatory clarity.{' '}
            <span className="text-gradient-gold">Operational readiness.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-9 leading-relaxed animate-fade-in animation-delay-200">
            WEB TATU HUB helps digital-asset and fintech teams understand local requirements, prepare licensing evidence, and build compliance into day-to-day operations across African markets.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 animate-fade-in animation-delay-300">
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:webtatuhub@gmail.com?subject=Compliance%20readiness%20discussion" className="flex items-center gap-2">
                Request a Readiness Review
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#approach">See How It Works</a>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-muted-foreground animate-fade-in animation-delay-400">
            <span className="inline-flex items-center gap-2"><Globe2 className="w-4 h-4 text-primary" /> Local context</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> Human-reviewed guidance</span>
            <span className="inline-flex items-center gap-2"><Landmark className="w-4 h-4 text-primary" /> No approval guarantees</span>
          </div>
          <Link to="/compliance" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-foreground transition-smooth">
            Find your Kenya regulator <ArrowRight className="w-4 h-4" />
          </Link>
          </div>

          <div className="relative max-w-xl mx-auto w-full animate-fade-in animation-delay-200">
            <div className="absolute -inset-5 rounded-[2rem] bg-primary/5 blur-2xl" />
            <div className="relative rounded-3xl border border-border bg-gradient-card p-6 sm:p-8 shadow-card">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">A practical compliance pathway</p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-foreground">From uncertainty to action</h2>
                </div>
                <div className="hidden sm:flex w-12 h-12 rounded-xl bg-primary/10 items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="space-y-3">
                {stages.map((stage, index) => (
                  <div key={stage.title} className="flex items-center gap-4 p-4 rounded-xl border border-border/80 bg-background/40">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-secondary flex items-center justify-center text-primary">
                      <stage.icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] tracking-wider text-primary font-semibold">0{index + 1}</span>
                        <h3 className="font-semibold text-foreground text-sm">{stage.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground">{stage.detail}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary/70 shrink-0" />
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground border-t border-border pt-4">
                Requirements vary by activity and jurisdiction. We distinguish sourced obligations from points that need regulator or local-counsel confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-border flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
