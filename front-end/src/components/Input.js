const Input = ({ name, value, onChange, placeholder }) => (
  <input
    name={name}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    style={{
      padding: "8px",
      marginBottom: "10px",
      width: "100%",
      borderRadius: "4px",
      border: "1px solid #ccc",
    }}
  />
);

export default Input;
