import React from 'react';
import { motion as Motion } from 'framer-motion';

const Reveal = ({
  children,
  className,
  delay = 0,
  amount = 0.2,
  as = 'div',
  y = 20,
}) => {
  const Component = Motion[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Component>
  );
};

export default Reveal;
