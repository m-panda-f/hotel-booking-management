import React from "react";

const GlassBox = ({ children, className = "" }) => {
  return (
    <div
      className={`glass-effect ${className}`}
      style={{
        borderRadius: "var(--radius-xl)",
        padding: "2rem",
      }}
    >
      {children}
    </div>
  );
};

export default GlassBox;
