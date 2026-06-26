const Spinner = ({ size = "md" }) => {
  const sizeClasses = {
    sm: "spinner-sm",
    md: "",
    lg: "spinner-lg",
  };

  return (
    <div className="flex items-center justify-center">
      <div className={`spinner-glass ${sizeClasses[size]}`} />
    </div>
  );
};

export default Spinner;
