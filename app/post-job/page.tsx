import { NavBar } from "@/components/NavBar";

type PostJobPageProps = {
  searchParams?: {
    lang?: string;
  };
};

export default function PostJobPage({ searchParams }: PostJobPageProps) {
  const lang = searchParams?.lang === "en" ? "en" : "zh";

  return (
    <>
      <NavBar lang={lang} />
      <main className="container layout">
        <section className="card">
          <h1>{lang === "zh" ? "企业发布岗位" : "Post a Job"}</h1>
          <p className="meta">
            {lang === "zh"
              ? "填写以下信息即可创建招聘需求（MVP 前端示例）。"
              : "Fill in the form below to create a job post (MVP frontend demo)."}
          </p>
        </section>

        <section className="card">
          <form className="form">
            <input placeholder={lang === "zh" ? "公司名称" : "Company Name"} />
            <input placeholder={lang === "zh" ? "岗位名称（中文）" : "Job Title (Chinese)"} />
            <input placeholder={lang === "zh" ? "岗位名称（英文）" : "Job Title (English)"} />
            <input placeholder={lang === "zh" ? "工作地点" : "Location"} />
            <select>
              <option>{lang === "zh" ? "全职" : "Full-time"}</option>
              <option>{lang === "zh" ? "兼职" : "Part-time"}</option>
              <option>{lang === "zh" ? "实习" : "Internship"}</option>
              <option>{lang === "zh" ? "远程" : "Remote"}</option>
            </select>
            <input placeholder={lang === "zh" ? "薪资范围" : "Salary Range"} />
            <textarea rows={6} placeholder={lang === "zh" ? "岗位描述" : "Job Description"} />
            <button className="btn" type="submit">
              {lang === "zh" ? "发布岗位" : "Publish Job"}
            </button>
          </form>
        </section>
      </main>
    </>
  );
}
