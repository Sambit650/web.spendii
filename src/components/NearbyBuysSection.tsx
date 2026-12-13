'use client';

import Link from 'next/link';
import { MapPinned, BellRing, CircleCheck, ArrowRight } from 'lucide-react';
import { GradientBlob } from './GradientBlob';
import { PhoneMockup } from './PhoneMockup';
import { useInView } from '@/hooks/useInView';

const steps = [
  {
    icon: MapPinned,
    title: 'Pin it',
    description: 'Type “Buy a helmet from Decathlon under 2k” or fill in the form, then pin the store on the map.',
  },
  {
    icon: BellRing,
    title: 'Get nudged',
    description: 'Pass within 200 m to 1 km and Spendii shows what you planned and what’s left in your budget.',
  },
  {
    icon: CircleCheck,
    title: 'Tap Bought it',
    description: 'The expense is logged from the notification, or matched when you add the payment later.',
  },
];

export function NearbyBuysSection() {
  const { ref, isInView } = useInView(0.15);

  return (
    <section id="nearby-buys" className="py-24 relative overflow-hidden scroll-mt-16">
      <GradientBlob color="var(--color-accent)" size="450px" className="top-1/4 left-[-200px]" />

      <div
        ref={ref}
        className={`relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-14 lg:gap-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
      >
        {/* Copy */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6 border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-accent)' }}>
            <MapPinned className="w-3.5 h-3.5" />
            Nearby Buys
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            <span className="gradient-text">Your budget, at the shop door.</span>
          </h2>
          <p className="text-lg mb-10 max-w-xl mx-auto lg:mx-0" style={{ color: 'var(--color-muted)' }}>
            Pin where you plan to buy. When you&apos;re nearby, Spendii tells you what&apos;s left before you walk in. Tap Bought it and it&apos;s logged.
          </p>

          <ul className="space-y-5 max-w-xl mx-auto lg:mx-0 text-left">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(40,211,165,0.12)' }}>
                    <Icon className="w-5 h-5" style={{ color: 'var(--color-accent)' }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">{step.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/support#nearby-buys"
            className="group mt-10 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-white"
            style={{ color: 'var(--color-secondary)' }}
          >
            How Nearby Buys uses your location
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Lock-screen notification */}
        <div className="flex-shrink-0">
          <PhoneMockup
            src="/screens/nearby-alert.png"
            alt="iPhone lock screen with a Spendii notification: Decathlon is nearby, you planned a helmet for about ₹2,000, and ₹3,400 is left in Shopping"
            className="w-[240px] sm:w-[270px] lg:w-[300px]"
          />
        </div>
      </div>
    </section>
  );
}
