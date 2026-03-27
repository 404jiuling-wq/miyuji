import Link from "next/link";
import type { Job } from "@/lib/jobs";

type JobCardProps = {
  job: Job;
  lang: "zh" | "en";
};

export function JobCard({ job, lang }: JobCardProps) {
  return (
    <article className="card">
      <span className="badge">{job.type}</span>
      <h3>{lang === "zh" ? job.title : job.titleEn}</h3>
      <p className="meta">
        {job.company} - {job.location}
      </p>
      <p>{lang === "zh" ? job.summary : job.summaryEn}</p>
      <p className="meta">{job.salary}</p>
      <Link className="btn" href={`/jobs/${job.id}?lang=${lang}`}>
        {lang === "zh" ? "查看详情" : "View Details"}
      </Link>
    </article>
  );
}
