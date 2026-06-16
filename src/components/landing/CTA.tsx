'use client';

import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui';

/*
 * Closing CTA. Accent-filled block, mirrors the prototype's final CTA section.
 * Footer lives on the page shell (src/app/page.tsx), not here.
 */

export default function CTA() {
  return (
    <section className="px-6 py-24">
      <div className="max-w-[1180px] mx-auto">
        <div className="relative overflow-hidden rounded-[28px] bg-accent text-white px-8 py-16 md:px-16 text-center shadow-[var(--shadow-glow)]">
          <div className="absolute inset-0 grain opacity-30 pointer-events-none" aria-hidden="true" />
          <div
            className="absolute -bottom-32 -right-20 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.18), transparent 70%)' }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="font-display font-bold tracking-tight text-[clamp(28px,4vw,48px)] leading-[1.04]">
              Point it at your website.<br />
              Watch it set itself up.
            </h2>
            <p className="mt-4 text-[17px] text-white/80 max-w-[480px] mx-auto leading-relaxed">
              Paste your URL and MaptrAI builds your workspace, your customer profile,
              and your first run. No setup call.
            </p>
            <div className="mt-8 flex justify-center">
              <a href="https://leadgen.maptrai.com/signup">
                <Button variant="white" size="lg" iconRight={ArrowRight}>
                  Start your first campaign
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
