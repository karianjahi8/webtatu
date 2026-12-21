import { ArrowRight, ClipboardList, FileCheck2, Settings2, RefreshCw, ShieldCheck, BookOpenCheck } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: ClipboardList,
      title: 'Regulatory Mapping',
      description: 'Clarify the regulatory questions around your activity, operating model, and target market before you commit to a launch plan.',
      features: [
        'Activity and jurisdiction scoping',
        'Source-linked requirement mapping',
        'Open questions flagged for confirmation'
      ]
    },
    {
      icon: FileCheck2,
      title: 'Licensing Readiness',
      description: 'Prepare a structured view of the application work, supporting evidence, gaps, and responsibilities for your team.',
      features: [
        'Checklist and evidence planning',
        'Document-gap review',
        'Submission preparation support'
      ]
    },
    {
      icon: Settings2,
      title: 'Compliance Operations',
      description: 'Translate obligations into governance, controls, ownership, and repeatable routines that fit your business.',
      features: [
        'Control and policy design support',
        'Accountability and action tracking',
        'Team training and implementation'
      ]
    },
    {
      icon: RefreshCw,
      title: 'Ongoing Readiness',
      description: 'Keep compliance work active as your organization, products, and regulatory environment change.',
      features: [
        'Periodic obligation reviews',
        'Change-impact triage',
        'Escalation to local advisers when needed'
      ]
    }
  ];

  const clientTypes = [
    'Virtual-asset service providers',
    'Stablecoin and payment businesses',
    'International projects entering African markets',
    'Institutions exploring regulated digital-asset activity'
  ];

  return (
    <section id="services" className="py-24 lg:py-32 relative bg-gradient-dark">
      {/* Subtle pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-6">
            <span className="text-sm text-primary font-medium uppercase tracking-wider">Compliance Services</span>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            Compliance support built around{' '}
            <span className="text-gradient-gold">the work itself</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            Clear, advisor-led support from scoping through ongoing operations. We help distinguish documented requirements from questions that require regulator or local-counsel confirmation.
          </p>
        </div>

        {/* Services Grid */}
        <div id="approach" className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative p-7 rounded-2xl border bg-gradient-card border-border hover:border-primary/30 transition-smooth hover:shadow-card"
            >
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-secondary group-hover:bg-primary/10 transition-smooth">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="font-serif text-xl md:text-2xl mb-3 text-foreground">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="w-3 h-3 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 lg:p-8 rounded-2xl border border-primary/20 bg-primary/5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <BookOpenCheck className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-xl text-foreground mb-1">Who we work with</h3>
            <p className="text-sm text-muted-foreground">Support can be scoped for the organization, product, activity, and jurisdiction.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {clientTypes.map((type) => <span key={type} className="px-3 py-2 rounded-full bg-background/60 border border-border text-xs text-muted-foreground">{type}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
