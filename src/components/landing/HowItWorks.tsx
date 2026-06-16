'use client';

import { Search, Sparkles, Eye, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Badge } from '@/components/ui';

/*
 * "How it works" four-step spine. Maps to the real backend pipeline,
 * collapsed to the four moves a customer cares about: scrape, personalize,
 * review, push. Plain English: no ICP/B2B/WHS jargon.
 */

interface Step {
  number: string;
  title: string;
  body: string;
  icon: LucideIcon;
}

const steps: Step[] = [
  {
    number: '01',
    icon: Search,
    title: 'Scrape',
    body: 'We find the people who match your customer description across multiple sources, then verify each work email so you only see real contacts.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Personalize',
    body: 'For each contact we read recent activity and company signals, then draft a first email grounded in real context. Not a template.',
  },
  {
    number: '03',
    icon: Eye,
    title: 'Review',
    body: 'Every lead is scored and queued for your approval. Keep, edit, or skip. Your taste stays in the loop.',
  },
  {
    number: '04',
    icon: Send,
    title: 'Push',
    body: 'Send straight to your outreach platform (we integrate with Instantly) or export to your stack. No copy paste.',
  },
];

export default function HowItWorks() {
  return (
    <>
      <section id="how" className="px-6 py-24">
        <div className="max-w-[1180px] mx-auto">
          <div className="max-w-[620px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
              How it works
            </p>
            <h2 className="font-display font-bold tracking-tight text-[clamp(30px,3.6vw,44px)] leading-[1.05] mt-4">
              Four moves, one connected loop.
            </h2>
            <p className="mt-4 text-[17px] text-text-secondary leading-relaxed">
              Each step feeds the next. By the time a lead lands in your queue, it has
              a verified email, a reason to reach out, and a draft to send.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-12">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="relative bg-bg-card rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[12px] text-text-muted">
                      {s.number}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[18px] mt-5">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-text-secondary leading-relaxed mt-2">
                    {s.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social proof / case studies placeholder */}
      <section id="proof" className="border-y border-border/70 bg-bg-secondary/50 px-6 py-20">
        <div className="max-w-[1180px] mx-auto text-center">
          <Badge tone="accent" className="mb-5">
            Trusted by founders running their own outreach
          </Badge>
          <h2 className="font-display font-bold tracking-tight text-[clamp(26px,3vw,38px)] leading-[1.1] max-w-[640px] mx-auto">
            Case studies coming soon.
          </h2>
          <p className="mt-4 text-[16px] text-text-secondary leading-relaxed max-w-[520px] mx-auto">
            We are running with a first cohort of customers in Sydney and the US. As
            their numbers come in, we will share the playbooks here.
          </p>
        </div>
      </section>
    </>
  );
}
