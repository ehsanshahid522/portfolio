import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FaCheckCircle, FaWhatsapp, FaArrowRight, FaGlobe,
  FaShoppingCart, FaLaptopCode, FaBrain, FaMobileAlt
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SpotlightCard from './SpotlightCard';

const serviceIconMap = {
  'business-websites': <FaGlobe className="text-cyan-400" />,
  'ecommerce-websites': <FaShoppingCart className="text-emerald-400" />,
  'custom-web-apps': <FaLaptopCode className="text-primary" />,
  'ai-applications': <FaBrain className="text-pink-400" />,
  'mobile-applications': <FaMobileAlt className="text-amber-400" />,
};

const ServiceCard = ({ service, index = 0, isServicePage = false }) => {
  const cleanCta = service.ctaText.replace(/\s*→\s*$/, '');

  return (
    <Motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.45 }}
      className="h-full"
    >
      <SpotlightCard className="p-6 sm:p-7 flex flex-col justify-between space-y-6 group h-full rounded-3xl">
        <div className="space-y-4">
          <div className="flex items-start gap-3.5 border-b border-white/[0.07] pb-4">
            <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-105 transition-transform">
              {serviceIconMap[service.id] || service.icon}
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary transition-colors tracking-tight">
                {service.title}
              </h3>
              <p className="text-xs text-primary/90 font-medium mt-0.5">
                {service.shortDesc}
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            {service.description}
          </p>

          <div className="space-y-2 pt-1">
            {service.features.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs text-slate-300">
                <FaCheckCircle className="text-primary size-3 flex-shrink-0" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2">
          {isServicePage ? (
            <a
              href={`https://wa.me/923457124397?text=Hi%20Ehsan,%20I'm%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs py-3 px-5 w-full justify-center gap-2"
            >
              <FaWhatsapp size={14} />
              <span>{cleanCta}</span>
            </a>
          ) : (
            <Link
              to="/contact"
              className="btn-outline text-xs py-2.5 px-5 w-full justify-center group-hover:border-primary/50"
            >
              <span>{cleanCta}</span>
              <FaArrowRight size={10} />
            </Link>
          )}
        </div>
      </SpotlightCard>
    </Motion.div>
  );
};

export default ServiceCard;
