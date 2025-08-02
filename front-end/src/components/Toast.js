const Toast = ({ message }) => {
  if (!message) return null;
  return (
    <div style={{ background: "#def", padding: "10px", marginTop: "10px" }}>
      {message}
    </div>
  );
};

export default Toast;
