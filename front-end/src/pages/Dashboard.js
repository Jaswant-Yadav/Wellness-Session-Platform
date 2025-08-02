import { useEffect, useState } from "react";
import axios from "../api/axiosInstance";
import Navbar from "../components/Navbar";

const Dashboard = () => {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        axios.get("/sessions").then((res) => setSessions(res.data));
    }, []);

    return (
        <div className="dashboard">
            <Navbar />
            <h2>Published Wellness Sessions</h2>

            {sessions.map((s) => (
                <div className="session-card" key={s._id}>
                    <h3>{s.title}</h3>
                    <p><strong>Tags: </strong>{s.tags.join(", ")}</p>
                    <p><strong>Created at :</strong>{s.created_at}</p>
                    <a
                        href={
                            s.json_file_url.startsWith("http")
                                ? s.json_file_url
                                : `https://${s.json_file_url}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="json-link"
                    >
                        View JSON File
                    </a>
                </div>
            ))}
        </div>
    );
};

export default Dashboard;
