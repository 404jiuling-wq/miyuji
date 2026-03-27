import Link from "next/link";
import { JobCard } from "@/components/JobCard";
import { NavBar } from "@/components/NavBar";
import { jobs } from "@/lib/jobs";

type PageProps = {
  searchParams?: {
    lang?: string;
  };
};

export default function Home({ searchParams }: PageProps) {
  const lang = searchParams?.lang === "en" ? "en" : "zh";

  return (
    <>
      <NavBar lang={lang} />
      <main className="container">
        <section className="hero">
          <h1>
            {lang === "zh" ? (
              <>
                百家争鸣
                <br />
                合作愉快
                <br />
                头文字
              </>
            ) : (
              "Find Your Next Great Job"
            )}
          </h1>
          {lang === "zh" && (
            <p>
              百合是很特别，很美好的。她们会因为世俗的原因以及不确定对方是否有着和自己一样的感情而小心翼翼的对待着对方，是世界上最纯真，最美好的关系。
            </p>
          )}
        </section>

        <section>
          <h2 className="section-title">
            {lang === "zh" ? "最新岗位" : "Latest Openings"}
          </h2>
          <div className="grid">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} lang={lang} />
            ))}
          </div>
        </section>

        <div className="footer">
          <Link href={`/jobs?lang=${lang}`}>
            {lang === "zh" ? "查看更多岗位 ->" : "See all jobs ->"}
          </Link>
        </div>
      </main>
    </>
  );
}
