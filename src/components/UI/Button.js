import React from "react";


const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  isLoading = false,
  icon: Icon,
  className = "",
  ...props
}) => {
  return (
    <button
      className={`btn-custom btn-${variant} btn-${size} ${className}`}
      onClick={onClick}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <span className="spinner-border me-2" role="status"></span>}
      {!isLoading && Icon && <Icon className="me-2" />}
      <span className="btn-text">{children}</span>
    </button>
  );
};

export default Button;
