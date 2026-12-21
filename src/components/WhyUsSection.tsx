import { MapPin, BookOpenCheck, Users, Eye, CheckCircle } from 'lucide-react';

const WhyUsSection = () => {
  const differentiators = [
    {
      icon: BookOpenCheck,
      title: 'Evidence before assertion',
      description: 'Requirements are tied to their source and scope. Where a guide is silent or applicability is unclear, we say so rather than fill the gap with a guess.',
      points: [
        'Source and date visibility',
        'Clear separation of fact and interpretation',
        'Open questions tracked for confirmation'
      ]
    },
    {
      icon: MapPin,
      title: 'Activity-specific scope',
      description: 'A provider’s legal and operational footprint depends on what it does, where, and how. We scope before applying a checklist.',
      points: [
        'Product and activity mapping',
        'Jurisdiction-by-jurisdiction view',
        'Regulator and counsel escalation'
      ]
    },
    {
      icon: Users,
      title: 'Built with your team',
      description: 'Compliance only works when people know what they own and how to carry it out. We focus on implementation and internal capability.',
      points: [
        'Clear owners and next actions',
        'Practical training and handover',
        'Operating routines, not shelfware'
      ]
    },
    {
      icon: Eye,
      title: 'Independent and accountable',
      description: 'We support informed decisions without promising approval or presenting our work as a substitute for legal advice.',
      points: [
        'No guaranteed regulatory outcomes',
        'Local expertise when required',
        'Transparent limits and assumptions'
      ]
    }
  ];

  return (
    <section id="why-us" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-6">
            <span className="text-sm text-primary font-medium uppercase tracking-wider">How We Work</span>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6">
            Compliance is a practice,{' '}
            <span className="text-gradient-gold">not a document</span>
          </h2>
          
          <p className="text-lg text-muted-foreground">
            We make regulatory work understandable, attributable, and actionable—while keeping expert judgment and local confirmation in the loop.
          </p>
        </div>

        {/* Differentiators */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {differentiators.map((item, index) => (
            <div 
              key={index}
              className="group relative p-8 lg:p-10 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-smooth hover:shadow-card"
            >
              {/* Number badge */}
              <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center shadow-lg">
                <span className="font-serif text-lg text-primary-foreground font-bold">{index + 1}</span>
              </div>

              <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-smooth">
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="font-serif text-2xl md:text-3xl mb-4 text-foreground">
                {item.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                {item.description}
              </p>
              
              <ul className="space-y-3">
                {item.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
