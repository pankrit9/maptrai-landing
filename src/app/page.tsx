import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import Features from '@/components/landing/Features';
import CTA from '@/components/landing/CTA';
import { Logo, Button } from '@/components/ui';

/*
 * Public landing page served at maptrai.com.
 * Standalone build extracted from leadgen.maptrai.com root. No auth, no
 * dashboard. CTAs funnel to the leadgen tool subdomain.
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Sticky nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-bg-primary/80 border-b border-border/70">
        <div className="max-w-[1180px] mx-auto px-6 h-[68px] flex items-center justify-between">
          <a href="/" aria-label="MaptrAI home">
            <Logo size="md" />
          </a>
          <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-text-secondary whitespace-nowrap">
            <a href="#how" className="hover:text-text-primary transition-colors">
              How it works
            </a>
            <a href="#what-you-get" className="hover:text-text-primary transition-colors">
              What you get
            </a>
            <a href="#proof" className="hover:text-text-primary transition-colors">
              Case studies
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="https://leadgen.maptrai.com/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </a>
            <a href="https://leadgen.maptrai.com/signup">
              <Button variant="dark" size="sm">Get started</Button>
            </a>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CTA />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 bg-bg-primary">
        <div className="max-w-[1180px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-text-muted">
          <Logo size="sm" />
          <span className="text-center">
            Outreach intelligence for teams that send fewer, better emails.
          </span>
          <span>&copy; {new Date().getFullYear()} MaptrAI</span>
        </div>
      </footer>
    </div>
  );
}
