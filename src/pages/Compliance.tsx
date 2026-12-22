import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Landmark, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const services = [
  { value: 'custodial-wallet', label: 'Custodial wallet', regulator: 'CBK' },
  { value: 'payment-processor', label: 'Payment processor', regulator: 'CBK' },
  { value: 'stablecoin-issuer', label: 'Stablecoin issuer', regulator: 'CBK' },
  { value: 'exchange', label: 'Exchange', regulator: 'CMA' },
  { value: 'broker', label: 'Broker', regulator: 'CMA' },
  { value: 'investment-adviser', label: 'Investment adviser', regulator: 'CMA' },
  { value: 'asset-manager', label: 'Asset manager', regulator: 'CMA' },
  { value: 'token-offering', label: 'Token offering', regulator: 'CMA' },
] as const;

const Compliance = () => {
  const [serviceValue, setServiceValue] = useState('');
  const selectedService = services.find((service) => service.value === serviceValue);

  return (
    <>
      <Helmet>
        <title>Kenya Licence Finder | WEB TATU HUB</title>
        <meta name="description" content="Select a virtual-asset service to see the CBK or CMA regulator shown by Web Tatu Hub's Kenya service mapping." />
        <link rel="canonical" href="https://webtatuhub.com/compliance" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="absolute inset-0 bg-gradient-dark" />
            <div
              className="absolute top-12 right-0 h-[34rem] w-[34rem] opacity-20"
              style={{ background: 'radial-gradient(ellipse at center, hsl(40 80% 55% / 0.18) 0%, transparent 70%)' }}
            />
            <div className="container mx-auto px-6 lg:px-12 relative z-10">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-6">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  <span className="text-sm text-primary font-medium uppercase tracking-wider">Kenya · Regulator Finder</span>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                  Find the regulator for your <span className="text-gradient-gold">service.</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Choose the activity that best describes your service to see the regulator indicated by this Kenya service mapping.
                </p>
              </div>

              <div className="max-w-3xl mx-auto rounded-3xl border border-border bg-gradient-card p-6 sm:p-10 shadow-card">
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Landmark className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold mb-2">Licence finder</p>
                    <h2 className="font-serif text-2xl sm:text-3xl text-foreground">Start with your activity</h2>
                    <p className="text-sm text-muted-foreground mt-2">Select one service to view its mapped regulator.</p>
                  </div>
                </div>

                <div className="max-w-xl">
                  <Label htmlFor="service-selector" className="text-foreground mb-2 block">Service</Label>
                  <Select value={serviceValue} onValueChange={setServiceValue}>
                    <SelectTrigger id="service-selector" className="h-12 bg-background/70 border-border text-foreground">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.value} value={service.value}>{service.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="mt-6 min-h-32 rounded-2xl border border-border bg-background/40 p-6" aria-live="polite">
                  {selectedService ? (
                    <div role="status" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">Regulator shown for {selectedService.label}</p>
                        <p className="font-serif text-4xl text-gradient-gold">{selectedService.regulator}</p>
                      </div>
                      <div className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
                        Based on the service mapping provided for this finder.
                      </div>
                    </div>
                  ) : (
                    <p role="status" className="text-sm text-muted-foreground">Your mapped regulator will appear here after you choose a service.</p>
                  )}
                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  This finder is informational and is not legal advice. The mapping reflects the categories supplied for this tool; confirm current requirements for your exact activities with the relevant regulator and qualified Kenyan counsel.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 border-t border-border pt-6">
                  <Button variant="hero" size="lg" asChild>
                    <a href="mailto:webtatuhub@gmail.com?subject=Book%20a%20readiness%20assessment" className="inline-flex items-center gap-2">
                      Book a readiness assessment <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                  <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">Back to WEB TATU HUB home</Link>
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground mt-8">
                Activity, product design, custody, and other facts can affect regulatory analysis.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Compliance;