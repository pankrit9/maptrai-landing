'use client';

import { ArrowRight, Play, Check, Zap, Target, Sparkles, TrendingUp, Mail } from 'lucide-react';

import { Avatar, Badge, Button, ScoreRing } from '@/components/ui';

/*
 * Public landing hero. Ported from the prototype's landing.jsx hero section.
 * Copy is plain English (no ICP/B2B/jargon). All em-dashes from the prototype
 * have been substituted (mostly to commas or periods).
 */

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grain pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(90,67,232,0.10), transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative max-w-[1180px] mx-auto px-6 pt-20 pb-16 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        <div className="fadeup">
          <Badge tone="outline" icon={Zap} className="mb-6">
            Outreach intelligence, not a contact list
          </Badge>
          <h1 className="font-display font-bold tracking-[-0.02em] leading-[0.98] text-[clamp(40px,5.6vw,68px)]">
            Stop buying lists.<br />
            Start sending the<br />
            <span className="text-accent">right message</span>.
          </h1>
          <p className="mt-6 text-[18px] leading-relaxed text-text-secondary max-w-[480px]">
            MaptrAI finds the people who fit your offer, reads the signals around them,
            and writes the first email from real context. You approve and send.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="https://leadgen.maptrai.com/signup">
              <Button variant="primary" size="lg" iconRight={ArrowRight}>
                Start your first campaign
              </Button>
            </a>
            <a href="https://leadgen.maptrai.com/login">
              <Button variant="outline" size="lg" icon={Play}>
                See a live run
              </Button>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Set up in two minutes
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              No list to upload
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Verified emails only
            </span>
          </div>
        </div>

        {/* Hero product visual */}
        <div className="fadeup" style={{ animationDelay: '0.1s' }}>
          <HeroCard />
        </div>
      </div>
    </section>
  );
}

/*
 * Floating hero product card. Mirrors the prototype's HeroCard composition.
 */
function HeroCard() {
  return (
    <div className="relative">
      <div className="relative z-10 bg-bg-card rounded-2xl border border-border shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-text-muted">
            <Target className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Heads of Growth, Series A to B
          </div>
          <Badge tone="signal" dot pulse>
            Live run
          </Badge>
        </div>
        <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-border bg-bg-primary/60">
          <Avatar name="Marcus Delgado" size={46} ring />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-[15px] truncate">Marcus Delgado</div>
            <div className="text-[12.5px] text-text-secondary truncate">
              VP of Growth, Linework
            </div>
          </div>
          <ScoreRing score={94} size={46} />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          <Badge tone="signal" icon={TrendingUp}>
            Series B (3w ago)
          </Badge>
          <Badge tone="accent" icon={Sparkles}>
            Posted on activation
          </Badge>
        </div>
        <div className="mt-3.5 p-3.5 rounded-xl bg-text-primary text-white/90">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-white/50 uppercase tracking-wider mb-1.5">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Draft email
          </div>
          <div className="text-[13px] leading-relaxed text-white/85 font-mono">
            &ldquo;Saw the Series B and your note on activation being the top bet for 2026,
            congrats on both...&rdquo;
          </div>
        </div>
      </div>
      <div className="absolute -right-4 -bottom-5 z-20 bg-bg-card rounded-xl border border-border shadow-float px-3.5 py-2.5 flex items-center gap-2.5">
        <span className="w-7 h-7 rounded-lg bg-signal-soft text-success flex items-center justify-center">
          <Mail className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <div className="text-[11px] text-text-muted leading-none">Reply received</div>
          <div className="text-[13px] font-semibold mt-0.5">2 hours ago</div>
        </div>
      </div>
      <div className="absolute -left-5 top-10 z-20 bg-bg-card rounded-xl border border-border shadow-float px-3 py-2 hidden sm:flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-success animate-pulse" aria-hidden="true" />
        <span className="text-[12px] font-semibold">Scoring 42 leads...</span>
      </div>
    </div>
  );
}
