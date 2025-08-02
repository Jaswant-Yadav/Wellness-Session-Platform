import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";
import Input from "../components/Input";
import Button from "../components/Button";
import Toast from "../components/Toast";

let autoSaveTimer;

const SessionEditor = () => {
  const { id } = useParams();
  const [session, setSession] = useState({
    title: "",
    tags: "",
    json_file_url: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Fetch session if editing existing one
  useEffect(() => {
    if (id) {
      axios.get(`/my-sessions/${id}`).then((res) => setSession(res.data));
    }
  }, [id]);

  // Handle form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSession((prev) => ({ ...prev, [name]: value }));

    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => autoSave(), 5000);
  };

  // Auto-save draft after 5 seconds
  const autoSave = async () => {
    try {
      const res = await axios.post("/my-sessions/save-draft", {
        ...session,
        sessionId: id,
      });

      if (!id) {
        navigate(`/session-editor/${res.data._id}`);
      }

      setMessage("✅ Draft auto-saved");
      setTimeout(() => setMessage(""), 9000);
    } catch (err) {
      setMessage("❌ Failed to auto-save");
      setTimeout(() => setMessage(""), 9000);
    }
  };

  // Manually publish session
  const handlePublish = async () => {
    try {
      await axios.post("/my-sessions/publish", {
        sessionId: id,
      });
      navigate("/my-sessions");
    } catch (err) {
      setMessage("❌ Failed to publish");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="session-editor">
      <h2>Session Editor</h2>
      <Toast message={message} />

      <Input
        name="title"
        value={session.title}
        onChange={handleChange}
        placeholder="Session Title"
      />

      <Input
        name="tags"
        value={session.tags}
        onChange={handleChange}
        placeholder="Tags (comma-separated)"
      />

      <Input
        name="json_file_url"
        value={session.json_file_url}
        onChange={handleChange}
        placeholder="JSON File URL"
      />

      <Button onClick={handlePublish}>Publish</Button>
    </div>
  );
};

export default SessionEditor;
