import { ArrowUpRight } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";
import { REF_JOBS } from "@/data/reference-content";

export function RefJobs() {
  return (
    <div className="cl-wrap">
      <section className="cl-jobs" id="jobs" aria-labelledby="cl-jobs-heading">
        <div className="cl-jobs-head">
          <div>
            <p className="cl-section-kicker">Opportunities</p>
            <h2 id="cl-jobs-heading" className="cl-h2">
              Latest Jobs &amp; Internships
            </h2>
          </div>
          <a
            href={EXTERNAL_URLS.jobs}
            target="_blank"
            rel="noopener noreferrer"
            className="cl-btn cl-btn-line"
          >
            View live portal
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div>
          {REF_JOBS.map((job) => (
            <a
              key={job.id}
              className="cl-job"
              href={job.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <b className="cl-job-title">{job.title}</b>
              <span className="cl-job-meta">
                {job.type} · {job.meta}
              </span>
              <span className="cl-job-apply">
                Apply Now
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>

        <p className="cl-jobs-note">
          Sample role preview matching the live Codelemon homepage. Browse
          current verified openings and apply directly on the Job Portal.
        </p>
      </section>
    </div>
  );
}
