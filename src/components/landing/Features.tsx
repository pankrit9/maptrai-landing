'use client';

import { Target, Sparkles, Radar, Mail, Brain, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/*
 * "What you get" value props. Three columns at lg, two at md, one on mobile.
 * Copy is plain English: no ICP, no B2B, no jargon. Hover lift matches the
 * prototype's spine card.
 */

interface ValueProp {
  title: string;
  body: string;
  icon: LucideIcon;
}

const props: ValueProp[] = [
  {
    icon: Target,
    title: 'The right people, not a giant list',
    body: 'Describe your customer once. MaptrAI builds a standing search so the right contacts keep arriving instead of going stale in a CSV.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified email, ready to send',
    body: 'Every contact is enriched with a verified work email and a confidence grade. No bounces, no scrubbing.',
  },
  {
    icon: Radar,
    title: 'Signals that say "now"',
    body: 'We watch for raises, new hires, leadership changes, and posts that tell you when someone is open to a conversation.',
  },
  {
    icon: Brain,
    title: 'Research in plain language',
    body: 'For every lead, a short brief on the person and the company so you walk into the conversation with context.',
  },
  {
    icon: Sparkles,
    title: 'A first email drafted for you',
    body: 'A personal opener written from the research and the signal, not a generic template. You approve, edit, or skip.',
  },
  {
    icon: Mail,
    title: 'Push to your sender, in one click',
    body: 'Send through Instantly or export. Keep the workflow you already trust. We take the busywork off the top.',
  },
];

export default function Features() {
  return (
    <section id="what-you-get" className="bg-bg-card border-y border-border/70 px-6 py-24">
      <div className="max-w-[1180px] mx-auto">
        <div className="max-w-[620px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
            What you get
          </p>
          <h2 className="font-display font-bold tracking-tight text-[clamp(30px,3.6vw,44px)] leading-[1.05] mt-4">
            Not just leads. A reason to write.
          </h2>
          <p className="mt-4 text-[17px] text-text-secondary leading-relaxed">
            Most tools stop at a name and an email. MaptrAI brings every lead with a
            score, a reason, the research, and a draft. The work is done. You just decide.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {props.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group bg-bg-primary rounded-2xl border border-border p-6 shadow-soft hover:shadow-card transition-all hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[12px] text-text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-[18px] mt-5">{p.title}</h3>
                <p className="text-[14px] text-text-secondary leading-relaxed mt-2">
                  {p.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
