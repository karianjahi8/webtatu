import { ShieldCheck, MapPin, Users, Landmark, Target, Eye, Heart } from 'lucide-react';
import logo from '@/assets/logo.png';

const AboutSection = () => {
  const pillars = [
    {
      icon: MapPin,
      title: 'Local Market Context',
      description: 'We start with the actual activity, jurisdiction, and operating model—not a generic checklist.'
    },
    {
      icon: ShieldCheck,
      title: 'Source-aware Guidance',
      description: 'We make the basis of an obligation visible and flag where interpretation or regulator confirmation is needed.'
    },
    {
      icon: Users,
      title: 'Operational Capability',
      description: 'We help teams turn requirements into owned actions, supporting internal understanding and follow-through.'
    },
    {
      icon: Landmark,
      title: 'Expert-led, Platform-neutral',
      description: 'Independent support grounded in governance, risk awareness, and long-term institutional value.'
    }
  ];

  const missionVisionValues = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To help organizations navigate African regulatory requirements and build responsible, sustainable compliance operations for digital-asset and blockchain activity.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be a trusted partner for clear, practical, and accountable compliance across Africa’s evolving digital economy.'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Accuracy over assumption. Transparency over ambiguity. Local context with global discipline. Capacity building over dependency. Long-term value over quick wins.'
    }
  ];

  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-6">
              <span className="text-sm text-primary font-medium uppercase tracking-wider">About Us</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight">
              Compliance that works in{' '}
              <span className="text-gradient-gold">African operating contexts</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              WEB TATU HUB is an Africa-focused compliance-as-a-service partner for organizations building, entering, or operating in digital-asset and blockchain markets.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              We help teams clarify what applies to their activity, organize licensing evidence, strengthen operating controls, and keep compliance work visible. Guidance is source-attributed and advisor-reviewed; it does not replace legal advice or guarantee a regulatory outcome.
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <img src={logo} alt="WEB TATU HUB Logo" className="w-14 h-14 rounded-lg object-contain" />
              <div>
                <p className="font-semibold text-foreground">WEB TATU HUB</p>
                <p className="text-sm text-muted-foreground">Compliance Services for African Markets</p>
              </div>
            </div>
          </div>

          {/* Pillars Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => (
              <div 
                key={index}
                className="group p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/30 transition-smooth hover:shadow-card"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-smooth">
                  <pillar.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl mb-2 text-foreground">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="mt-24 pt-16 border-t border-border">
          <div className="text-center mb-12">
            <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl mb-4">
              Guided by <span className="text-gradient-gold">Purpose & Principles</span>
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our mission, vision, and values put clarity, accountability, and practical implementation first.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {missionVisionValues.map((item, index) => (
              <div 
                key={index}
                className="group text-center p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-smooth hover:shadow-card"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 mx-auto group-hover:scale-105 transition-smooth">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-serif text-xl mb-4 text-foreground">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
