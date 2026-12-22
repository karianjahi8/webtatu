import { Button } from '@/components/ui/button';
import { ArrowRight, Mail, Calendar, Building2, Rocket, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-dark" />
      
      {/* Decorative elements */}
      <div 
        className="absolute top-0 left-1/4 w-[600px] h-[600px] opacity-20"
        style={{ background: 'radial-gradient(ellipse at center, hsl(40 80% 55% / 0.2) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] opacity-15"
        style={{ background: 'radial-gradient(ellipse at center, hsl(40 80% 55% / 0.15) 0%, transparent 70%)' }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="relative p-10 lg:p-16 rounded-3xl bg-gradient-card border border-border shadow-card overflow-hidden">
            {/* Subtle corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-[100px]" />
            
            <div className="text-center relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
                <span className="text-sm text-primary font-medium uppercase tracking-wider">Compliance Readiness</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
                Make compliance work{' '}
                <span className="text-gradient-gold">for your operating model.</span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                Discuss licensing readiness, evidence gaps, or ongoing controls with our team. We scope support around your activities and the markets you serve.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <Button variant="cta" asChild>
                  <a href="mailto:webtatuhub@gmail.com" className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Book a Readiness Assessment
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </Button>
                <Button variant="heroOutline" size="lg" asChild>
                  <Link to="/compliance" className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Use the Kenya Licence Finder
                  </Link>
                </Button>
              </div>

              {/* Trust line */}
              <p className="text-sm text-muted-foreground">
                Confidential discussions. Pragmatic advice. Africa-focused solutions.
              </p>
            </div>
          </div>

          {/* Secondary info */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 rounded-xl bg-secondary/30 border border-border">
              <Landmark className="w-8 h-8 text-primary mx-auto mb-3" />
              <h4 className="font-serif text-lg text-foreground mb-2">Digital-asset businesses</h4>
              <p className="text-sm text-muted-foreground">Licensing readiness and compliance operations scoped to your activities</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-secondary/30 border border-border">
              <Building2 className="w-8 h-8 text-primary mx-auto mb-3" />
              <h4 className="font-serif text-lg text-foreground mb-2">Fintech &amp; payments</h4>
              <p className="text-sm text-muted-foreground">Regulatory mapping, evidence preparation, and operating controls</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-secondary/30 border border-border">
              <Rocket className="w-8 h-8 text-primary mx-auto mb-3" />
              <h4 className="font-serif text-lg text-foreground mb-2">Global entrants</h4>
              <p className="text-sm text-muted-foreground">Market-specific planning and local compliance coordination</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
