import Link from "next/link";

type NavBarProps = {
  lang: "zh" | "en";
};

export function NavBar({ lang }: NavBarProps) {
  const t = {
    home: lang === "zh" ? "首页" : "Home",
    jobs: lang === "zh" ? "岗位" : "Jobs",
    post: lang === "zh" ? "企业发布" : "Post a Job"
  };

  return (
    <header className="container nav">
      <Link href="/" style={{ fontWeight: 700 }}>
        弥雨迹 文学工坊
      </Link>
      <nav className="nav-links">
        <Link href={`/?lang=${lang}`}>{t.home}</Link>
        <Link href={`/jobs?lang=${lang}`}>{t.jobs}</Link>
        <Link href={`/post-job?lang=${lang}`}>{t.post}</Link>
        <Link href={lang === "zh" ? "/?lang=en" : "/?lang=zh"}>
          {lang === "zh" ? "EN" : "中文"}
        </Link>
      </nav>
    </header>
  );
}
