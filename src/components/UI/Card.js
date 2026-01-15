import React from "react";

const Card = ({
  children,
  className = "",
  noPadding = false,
  hover = true,
}) => {
  const cardStyle = {
    background: "var(--white)",
    borderRadius: "var(--radius-lg)",
    boxShadow: "var(--shadow-lux)",
    overflow: "hidden",
    border: "1px solid var(--surface-200)",
  };

  return (
    <div
      style={cardStyle}
      className={`${hover ? "hover-lift" : ""} ${className}`}
    >
      <div className={noPadding ? "" : "p-4"}>{children}</div>
    </div>
  );
};

export default Card;
