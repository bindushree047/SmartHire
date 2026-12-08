import { useEffect, useState } from "react";
import api from "../api";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("jobs/my-applications/")
      .then((response) => setApplications(response.data))
      .catch(() => setError("Could not load your applications."));
  }, []);

  return (
    <main className="page">
      <h1>My Applications</h1>

      {error && <p className="error">{error}</p>}

      {applications.map((application) => (
        <article className="job-card" key={application.id}>
          <h2>{application.job_title || `Job #${application.job}`}</h2>
          <p>Status: {application.status}</p>
          <p>
            Applied on:{" "}
            {application.applied_at
              ? new Date(application.applied_at).toLocaleDateString()
              : "Date unavailable"}
          </p>
        </article>
      ))}

      {applications.length === 0 && !error && (
        <p>You have not applied for any jobs yet.</p>
      )}
    </main>
  );
}