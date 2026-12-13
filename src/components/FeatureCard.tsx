import { ArrowRight, type LucideIcon } from 'lucide-react';

export function FeatureCard({
  icon: Icon,
  title,
  tagline,
  description,
  link,
}: {
  icon: LucideIcon;
  title: string;
  /** Optional one-line hook shown above the description. */
  tagline?: string;
  description: string;
  /** Optional link to a section that covers the feature in more depth. */
  link?: { href: string; label: string };
}) {
  return (
    <div className="card-glow h-full flex flex-col rounded-2xl p-6 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{ background: 'linear-gradient(135deg, rgba(140,91,244,0.15), rgba(96,173,255,0.15))' }}
      >
        <Icon className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {tagline && (
        <p className="text-sm font-medium mb-2" style={{ color: 'var(--color-accent)' }}>
          {tagline}
        </p>
      )}
      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>
        {description}
      </p>
      {link && (
        <a
          href={link.href}
          className="group mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-white"
          style={{ color: 'var(--color-secondary)' }}
        >
          {link.label}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>
      )}
    </div>
  );
}
