import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/logo.png';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/#about', label: 'About' },
    { href: '/#services', label: 'Services' },
    { href: '/compliance', label: 'Compliance' },
    { href: '/advisory', label: 'TATU' },
    { href: '/global-entry', label: 'ZARA' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-subtle'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img src={logo} alt="WEB TATU HUB Logo" className="w-10 h-10 rounded-lg object-contain" />
            <span className="font-serif text-xl tracking-wide text-foreground group-hover:text-primary transition-smooth">
              WEB TATU HUB
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.href === '/compliance' ? (
                <Link key={link.href} to={link.href} className="text-muted-foreground hover:text-foreground transition-smooth underline-animation font-medium text-sm uppercase tracking-wider">
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-smooth underline-animation font-medium text-sm uppercase tracking-wider">
                  {link.label}
                </a>
              )
            ))}
            <Button variant="heroOutline" size="sm" asChild>
              <a href="#contact">Book Consultation</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-background/98 backdrop-blur-md border-b border-border animate-fade-in">
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                link.href === '/compliance' ? (
                  <Link key={link.href} to={link.href} className="text-foreground hover:text-primary transition-smooth font-medium text-lg py-2" onClick={() => setIsMobileMenuOpen(false)}>
                    {link.label}
                  </Link>
                ) : (
                  <a key={link.href} href={link.href} className="text-foreground hover:text-primary transition-smooth font-medium text-lg py-2" onClick={() => setIsMobileMenuOpen(false)}>
                    {link.label}
                  </a>
                )
              ))}
              <Button variant="hero" className="mt-4" asChild>
                <a href="#contact">Book Consultation</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
