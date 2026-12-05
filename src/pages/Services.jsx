import React from 'react';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/common/SectionHeader';
import ServiceCard from '../components/common/ServiceCard';
import services from '../data/services';
import FreeConsultationBanner from '../components/FreeConsultationBanner';

const Services = () => {
  return (
    <PageShell title="Services">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-14">
        <SectionHeader
          tag="Capabilities"
          title={<>Client Services & <span className="gradient-text">Solutions</span></>}
          subtitle="Helping startups, founders, and growing teams turn ideas into fast, scalable, high-converting digital products."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => (
            <ServiceCard
              key={srv.id}
              service={srv}
              index={idx}
              isServicePage={true}
            />
          ))}
        </div>
      </section>

      <FreeConsultationBanner />
    </PageShell>
  );
};

export default Services;
