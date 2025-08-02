import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

const MySessions = () => {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/my-sessions").then((res) => setSessions(res.data));
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="my-sessions">
      <h2>My Sessions</h2>
      <button onClick={handleLogout}>Logout</button>
      <Link to="/" style={{marginRight:"270px"}}>Home</Link>
      <Link to="/session-editor">+ Create New Session</Link>
      {sessions.map((s) => (
        <div className="session-card" key={s._id}>
          <h3>{s.title}</h3>
          <p><strong>Status:</strong> {s.status}</p>
          <p><strong>Last Update : </strong>{s.updated_at}</p>
          <p><strong>Created at :</strong>{s.created_at}</p>
          <Link to={`/session-editor/${s._id}`}>Edit</Link>
        </div>
      ))}
    </div>
  );
};

export default MySessions;
