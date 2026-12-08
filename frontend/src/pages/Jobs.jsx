import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function Jobs() {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadJobs() {
    setLoading(true);
    setMessage("");

    try {
      const response = await api.get("jobs/", {
        params: search.trim() ? { search: search.trim() } : {},
      });

      // Supports either a normal list or Django REST Framework pagination.
      const results = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setJobs(results);
    } catch (error) {
      console.error("Error loading jobs:", error);
      setMessage("Could not load jobs. Make sure the Django backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
  }, []);

  async function applyForJob(jobId) {
    setMessage("");

    if (!user) {
      setMessage("Please log in before applying for a job.");
      return;
    }

    if (user.role !== "job_seeker") {
      setMessage("Only job seekers can apply for jobs.");
      return;
    }

    if (!resumeFile) {
      setMessage("Please select your resume file before applying.");
      return;
    }

    const coverLetter =
      window.prompt("Enter a short cover letter (optional):") || "";

    const formData = new FormData();
    formData.append("job", jobId);
    formData.append("resume", resumeFile);
    formData.append("cover_letter", coverLetter);

    try {
      await api.post("jobs/apply/", formData);
      setMessage("Your application was submitted successfully.");
      setResumeFile(null);

      // Clear the file input after successful submission.
      const fileInput = document.getElementById("resume-upload");
      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Error applying for job:", error);

      const responseData = error.response?.data;

      if (responseData) {
        setMessage(
          typeof responseData === "string"
            ? responseData
            : JSON.stringify(responseData)
        );
      } else {
        setMessage("Could not submit your application. Please try again.");
      }
    }
  }

  return (
    <main className="page">
      <h1>Find Your Next Job</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by job title or keyword"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              loadJobs();
            }
          }}
        />

        <button type="button" onClick={loadJobs}>
          Search
        </button>
      </div>

      {message && <p>{message}</p>}

      {loading && <p>Loading jobs...</p>}

      {!loading && jobs.length === 0 && (
        <p>No jobs found. Try another search.</p>
      )}

      <div className="job-list">
        {jobs.map((job) => (
          <article className="job-card" key={job.id}>
            <h2>{job.title}</h2>

            <p>
              <strong>Company:</strong> {job.company}
            </p>

            <p>
              <strong>Location:</strong> {job.location}
            </p>

            <p>
              <strong>Job Type:</strong> {job.job_type}
            </p>

            <p>
              <strong>Salary:</strong>{" "}
              {job.salary_min ?? "Not specified"} –{" "}
              {job.salary_max ?? "Not specified"}
            </p>

            <p>
              <strong>Description:</strong> {job.description}
            </p>

            {job.requirements && (
              <p>
                <strong>Requirements:</strong> {job.requirements}
              </p>
            )}

            {user?.role === "job_seeker" && (
              <div>
                <label htmlFor="resume-upload">
                  Select resume (PDF, DOC, or DOCX):
                </label>

                <input
                  id={`resume-upload-${job.id}`}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(event) => {
                  setResumeFile(event.target.files[0] || null);
                 }}
                />
                

                {resumeFile && (
                  <p>Selected file: {resumeFile.name}</p>
                )}

                <button
                  type="button"
                  onClick={() => applyForJob(job.id)}
                  disabled={!resumeFile}
                >
                  Apply
                </button>
              </div>
            )}

            {!user && <p>Log in as a job seeker to apply.</p>}
          </article>
        ))}
      </div>
    </main>
  );
}