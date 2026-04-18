const Button = ({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      className={`btn btn--${variant}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
