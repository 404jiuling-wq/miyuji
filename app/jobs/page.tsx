import { JobCard } from "@/components/JobCard";
import { NavBar } from "@/components/NavBar";
import { jobs } from "@/lib/jobs";

type JobsPageProps = {
  searchParams?: {
    lang?: string;
  };
};

export default function JobsPage({ searchParams }: JobsPageProps) {
  const lang = searchParams?.lang === "en" ? "en" : "zh";

  return (
    <>
      <NavBar lang={lang} />
      <main className="container">
        <h1 className="section-title">{lang === "zh" ? "岗位列表" : "Job Listings"}</h1>
        <div className="grid">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} lang={lang} />
          ))}
        </div>
      </main>
    </>
  );
}
