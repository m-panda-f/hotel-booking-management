import React from "react";

/**
 * @param {string} type - 'success' | 'danger' | 'info' | 'luxury' | 'default'
 * @param {string} size - 'sm' | 'md'
 */
const Badge = ({ children, type = "default", size = "md", className = "" }) => {
  return (
    <span className={`badge-lux badge-${type} badge-sz-${size} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
