import Link from "next/link";
import { notFound } from "next/navigation";
import { NavBar } from "@/components/NavBar";
import { getJobById } from "@/lib/jobs";

type JobDetailProps = {
  params: { id: string };
  searchParams?: { lang?: string };
};

export default function JobDetailPage({ params, searchParams }: JobDetailProps) {
  const lang = searchParams?.lang === "en" ? "en" : "zh";
  const job = getJobById(params.id);

 if (!job) notFound();

  return (
    <>
      <NavBar lang={lang} />
      <main className="container layout">
        <article className="card">
          <span className="badge">{job.type}</span>
          <h1>{lang === "zh" ? job.title : job.titleEn}</h1>
          <p className="meta">
            {job.company} - {job.location}
          </p>
          <p className="meta">{job.salary}</p>
          <p>{lang === "zh" ? job.summary : job.summaryEn}</p>

          <h3>{lang === "zh" ? "岗位职责" : "Responsibilities"}</h3>
          <ul>
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3>{lang === "zh" ? "任职要求" : "Requirements"}</h3>
          <ul>
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <aside className="card">
          <h2>{lang === "zh" ? "快速投递" : "Quick Apply"}</h2>
          <form className="form">
            <input placeholder={lang === "zh" ? "姓名" : "Full Name"} />
            <input placeholder={lang === "zh" ? "邮箱" : "Email"} />
            <input placeholder={lang === "zh" ? "简历链接（可选）" : "Resume Link (optional)"} />
            <textarea
              rows={5}
              placeholder={lang === "zh" ? "自我介绍" : "Short Introduction"}
            />
            <button className="btn" type="submit">
              {lang === "zh" ? "提交申请" : "Submit Application"}
            </button>
          </form>
          <p className="meta">{lang === "zh" ? "MVP 示例：未接后端接口" : "MVP demo: no backend integration yet"}</p>
          <p>
            <Link href={`/jobs?lang=${lang}`}>
              {lang === "zh" ? "<- 返回岗位列表" : "<- Back to listings"}
            </Link>
          </p>
        </aside>
      </main>
    </>
  );
}
