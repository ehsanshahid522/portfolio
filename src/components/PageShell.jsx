import React, { useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { pageVariants } from '../lib/motion';

const PageShell = ({ children, className = '', title }) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Ehsan Shahid`;
    } else {
      document.title = 'Ehsan Shahid | Full Stack MERN & AI Developer';
    }
  }, [title]);

  return (
    <Motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`page-shell ${className}`}
    >
      <div className="page-orb page-orb-1" />
      <div className="page-orb page-orb-2" />
      <div className="page-grid" />
      <div className="relative z-10">{children}</div>
    </Motion.main>
  );
};

export default PageShell;
