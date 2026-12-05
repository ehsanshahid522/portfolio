import React from 'react';
import Reveal from '../Reveal';

const SectionHeader = ({ tag, title, subtitle, align = 'center', className = 'mb-10 sm:mb-14' }) => {
  const alignment = align === 'left' ? 'text-left mr-auto' : 'text-center mx-auto';

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {tag && (
        <Reveal
          as="span"
          className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary uppercase tracking-widest mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          {tag}
        </Reveal>
      )}
      <Reveal as="h2" delay={0.05} className="section-title">
        {title}
      </Reveal>
      {subtitle && (
        <Reveal as="p" delay={0.1} className="section-subtitle !mb-0">
          {subtitle}
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeader;
