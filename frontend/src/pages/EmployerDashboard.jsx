import { useEffect, useState } from "react";
import api from "../api";

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    job_type: "full_time",
    salary_min: "",
    salary_max: "",
    description: "",
    requirements: "",
  });

  async function loadDashboard() {
    try {
      const jobsResponse = await api.get("jobs/");
      const applicationsResponse = await api.get("jobs/employer-applications/");

      setJobs(jobsResponse.data);
      setApplications(applicationsResponse.data);
    } catch {
      setMessage("Could not load dashboard data.");
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await api.post("jobs/", formData);
      setMessage("Job posted successfully.");

      setFormData({
        title: "",
        company: "",
        location: "",
        job_type: "full_time",
        salary_min: "",
        salary_max: "",
        description: "",
        requirements: "",
      });

      loadDashboard();
    } catch (error) {
      setMessage(
        error.response?.data
          ? JSON.stringify(error.response.data)
          : "Could not post the job."
      );
    }
  }

  async function updateStatus(applicationId, status) {
    try {
      await api.patch(`jobs/applications/${applicationId}/status/`, { status });
      setMessage("Application status updated.");
      loadDashboard();
    } catch {
      setMessage("Could not update application status.");
    }
  }

  return (
    <main className="page">
      <h1>Employer Dashboard</h1>

      <section className="form-container">
        <h2>Post a Job</h2>

        <form onSubmit={handleSubmit}>
          <label>Job Title</label>
          <input name="title" value={formData.title} onChange={handleChange} required />

          <label>Company</label>
          <input name="company" value={formData.company} onChange={handleChange} required />

          <label>Location</label>
          <input name="location" value={formData.location} onChange={handleChange} required />

          <label>Job Type</label>
          <select name="job_type" value={formData.job_type} onChange={handleChange}>
            <option value="full_time">Full-time</option>
            <option value="part_time">Part-time</option>
            <option value="internship">Internship</option>
            <option value="contract">Contract</option>
          </select>

          <label>Minimum Salary</label>
          <input
            type="number"
            name="salary_min"
            value={formData.salary_min}
            onChange={handleChange}
          />

          <label>Maximum Salary</label>
          <input
            type="number"
            name="salary_max"
            value={formData.salary_max}
            onChange={handleChange}
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label>Requirements</label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
          />

          <button type="submit">Post Job</button>
        </form>
      </section>

      {message && <p>{message}</p>}

      <section>
        <h2>Applications Received</h2>

        {applications.map((application) => (
          <article className="job-card" key={application.id}>
            <h3>{application.job_title || `Job #${application.job}`}</h3>
            <p>Applicant: {application.applicant_name || application.applicant}</p>
            <p>Status: {application.status}</p>

            <label>Update status</label>
            <select
              value={application.status}
              onChange={(event) =>
                updateStatus(application.id, event.target.value)
              }
            >
              <option value="pending">Pending</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="rejected">Rejected</option>
              <option value="hired">Hired</option>
            </select>
          </article>
        ))}

        {applications.length === 0 && <p>No applications received yet.</p>}
      </section>

      <section>
        <h2>Your Job Listings</h2>
        {jobs.map((job) => (
          <article className="job-card" key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.location}</p>
          </article>
        ))}
      </section>
    </main>
  );
}