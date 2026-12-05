import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { socialLinksList } from '../../data/socials';

const iconMap = {
  github: <FaGithub size={16} />,
  linkedin: <FaLinkedin size={16} />,
  instagram: <FaInstagram size={16} />,
  whatsapp: <FaWhatsapp size={16} />,
};

const SocialLinks = ({
  className = 'flex items-center justify-center lg:justify-start gap-2.5 pt-1',
  itemClass = 'social-pill text-slate-400 transition-colors',
}) => (
  <div className={className}>
    {socialLinksList.map((s) => (
      <Motion.a
        key={s.label}
        href={s.url}
        target="_blank"
        rel="noreferrer"
        aria-label={s.label}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.94 }}
        className={itemClass}
      >
        {iconMap[s.id]}
      </Motion.a>
    ))}
  </div>
);

export default SocialLinks;
