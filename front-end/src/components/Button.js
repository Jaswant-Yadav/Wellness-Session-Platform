const Button = ({ children, onClick }) => (
  <button
    onClick={onClick}
    style={{
      background: "#007bff",
      color: "#fff",
      border: "none",
      padding: "8px 16px",
      borderRadius: "4px",
      cursor: "pointer",
      marginRight: "8px"
    }}
  >
    {children}
  </button>
);

export default Button;
