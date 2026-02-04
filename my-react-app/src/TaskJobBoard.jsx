import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import './TaskJobBoard.css';

// --- API Fetch Function ---
const fetchJobs = async ({ queryKey }) => {
  const [_key, { geo, industry }] = queryKey;
  const url = `https://jobicy.com/api/v2/remote-jobs?geo=${geo}&industry=${industry}`;
  
  const response = await fetch(url);
  const data = await response.json();
  
  console.log("API Response:", data); // Check your console for this!
  return data.jobs || []; 
};

// --- Job Card Component ---
const JobCard = ({ job }) => (
  <div className="job-card">
    <div className="card-header">
      <div className="card-header-content">
        <img 
          src={job.companyLogo} 
          alt={job.companyName} 
          className="company-logo"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/64?text=Logo';
          }}
        />
        <div className="job-info">
          <h3 className="job-title">{job.jobTitle}</h3>
          <p className="company-name">{job.companyName}</p>
        </div>
      </div>
    </div>

    <div className="card-body">
      <div className="job-badges">
        {job.jobType && (
          <span className="badge badge-type">Job type: {job.jobType}</span>
        )}
        {job.jobLevel && (
          <span className="badge badge-level">Job level: {job.jobLevel}</span>
        )}
        {job.jobGeo && (
          <span className="badge badge-geo">Job location: {job.jobGeo}</span>
        )}
      </div>

      <div 
        className="job-excerpt"
        dangerouslySetInnerHTML={{ __html: job.jobExcerpt }}
      />

      <a 
        href={job.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="apply-button"
      >
        Apply Now →
      </a>
    </div>
  </div>
);

// --- Main Page ---
export default function TaskJobBoard() {
  const [geo, setGeo] = useState('');
  const [industry, setIndustry] = useState('');

  const { data: jobs, isLoading, isError, isFetching } = useQuery({
    queryKey: ['jobs', { geo, industry }],
    queryFn: fetchJobs,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });

  return (
    <div className="job-board">
      <header className="job-board-header">
        <div className="header-content">
          <h1 className="job-board-title">Task Job Board</h1>
          <p className="job-board-subtitle">This job board with filtering option was created for a task given. All information is sourced from the Jobicy API.</p>
        </div>
      </header>

      <div className="job-board-container">
        <div className="filter-section">
          <h2 className="filter-title">Filter Jobs</h2>
          <div className="filter-grid">
            <div className="filter-field">
              <label className="filter-label">Geography</label>
              <input 
                type="text"
                placeholder="e.g. usa, uk, anywhere"
                className="filter-input"
                value={geo}
                onChange={(e) => setGeo(e.target.value)}
              />
            </div>
            <div className="filter-field">
              <label className="filter-label">Industry</label>
              <input 
                type="text"
                placeholder="e.g. dev, copywriting, design"
                className="filter-input"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
              />
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="loading-container">
            <div className="loading-content">
              <div className="spinner"></div>
              <p className="loading-text">Loading amazing jobs...</p>
            </div>
          </div>
        ) : isError ? (
          <div className="error-container">
            <p className="error-text">Error loading jobs. Please try again.</p>
          </div>
        ) : jobs && jobs.length > 0 ? (
          <div className={`jobs-grid ${isFetching ? 'loading' : ''}`}>
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="empty-container">
            <p className="empty-text">No jobs found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
