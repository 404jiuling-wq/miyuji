export type Job = {
  id: string;
  title: string;
  titleEn: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Internship" | "Remote";
  salary: string;
  summary: string;
  summaryEn: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobs: Job[] = [
  {
    id: "illustrator",
    title: "插画师",
    titleEn: "Illustrator",
    company: "弥雨迹文学工坊",
    location: "Remote / On-site",
    type: "Full-time",
    salary: "薪资面议",
    summary: "擅长各种黑白插画、彩色插画，能根据项目风格进行创作。",
    summaryEn: "Create both black-and-white and full-color illustrations in multiple styles.",
    responsibilities: [
      "根据剧情与设定产出角色、场景与封面插画",
      "完成黑白线稿与彩色精修版本",
      "与编辑和作者沟通并按反馈迭代"
    ],
    requirements: [
      "擅长各种黑白插画、彩色插画",
      "具备稳定的风格控制与构图能力",
      "可按时交付并配合多轮修改"
    ]
  },
  {
    id: "frontend-engineer",
    title: "程序⚪",
    titleEn: "Programmer Circle",
    company: "NovaTech",
    location: "Shanghai / Remote",
    type: "Full-time",
    salary: "薪资面议",
    summary: "熟悉各种编程语言。",
    summaryEn: "Familiar with a wide range of programming languages.",
    responsibilities: [
      "Build React pages and reusable UI components",
      "Collaborate with product and design",
      "Improve loading and performance metrics"
    ],
    requirements: [
      "熟悉各种编程语言"
    ]
  },
  {
    id: "backend-engineer",
    title: "后端工程师",
    titleEn: "Backend Engineer",
    company: "BlueRiver AI",
    location: "Beijing",
    type: "Full-time",
    salary: "Competitive package",
    summary: "构建岗位检索、投递流程与统计接口。",
    summaryEn: "Build APIs for search, applications, and analytics.",
    responsibilities: [
      "Design scalable REST APIs",
      "Work with PostgreSQL and caching",
      "Implement observability and alerts"
    ],
    requirements: [
      "Solid Node.js and SQL foundations",
      "Familiar with cloud deployment",
      "System design interview readiness"
    ]
  },
  {
    id: "mist-city-novelist",
    title: "雾城小说家",
    titleEn: "Mist City Novelist",
    company: "弥雨迹文学工坊",
    location: "Hangzhou / Remote",
    type: "Full-time",
    salary: "薪资面议",
    summary: "创作都市悬疑长篇，负责世界观延展与角色成长线。",
    summaryEn: "Write long-form urban mystery stories with evolving characters.",
    responsibilities: [
      "Write weekly serialized chapters",
      "Design suspense arcs and plot twists",
      "Collaborate with editorial review"
    ],
    requirements: [
      "Strong storytelling rhythm",
      "Experience in serial fiction platforms",
      "Can deliver on fixed weekly schedule"
    ]
  },
  {
    id: "star-sea-novelist",
    title: "星潮小说家",
    titleEn: "Star Tide Novelist",
    company: "弥雨迹文学工坊",
    location: "Chengdu",
    type: "Full-time",
    salary: "Competitive package",
    summary: "负责太空歌剧题材创作，构建多文明叙事与战役线。",
    summaryEn: "Create space-opera fiction with multi-civilization narratives.",
    responsibilities: [
      "Build coherent sci-fi lore bible",
      "Write action-heavy chapters",
      "Coordinate terminology with translators"
    ],
    requirements: [
      "Good at sci-fi settings",
      "Can balance hard and soft sci-fi",
      "Portfolio of completed long stories"
    ]
  },
  {
    id: "ink-shadow-novelist",
    title: "墨影小说家",
    titleEn: "Ink Shadow Novelist",
    company: "弥雨迹文学工坊",
    location: "Nanjing / Remote",
    type: "Part-time",
    salary: "薪资面议",
    summary: "主攻古风权谋与群像叙事，提升角色冲突与台词质感。",
    summaryEn: "Write ancient-style political drama with strong ensemble cast.",
    responsibilities: [
      "Draft political conflict arcs",
      "Polish character voices and dialogue",
      "Support adaptation-ready outlines"
    ],
    requirements: [
      "Familiar with historical motifs",
      "Strong dialogue writing ability",
      "Able to produce detailed outlines"
    ]
  },
  {
    id: "frost-moon-novelist",
    title: "霜月小说家",
    titleEn: "Frost Moon Novelist",
    company: "弥雨迹文学工坊",
    location: "Wuhan",
    type: "Remote",
    salary: "Flexible compensation",
    summary: "创作治愈系奇幻故事，聚焦情感线和成长主题。",
    summaryEn: "Write healing fantasy stories focused on emotions and growth.",
    responsibilities: [
      "Plan warm and uplifting story beats",
      "Maintain a soft and consistent tone",
      "Revise chapters based on reader feedback"
    ],
    requirements: [
      "Strong emotional writing",
      "Experience with fantasy subgenres",
      "Open to iterative editing"
    ]
  },
  {
    id: "abyss-sound-novelist",
    title: "渊音小说家",
    titleEn: "Abyss Echo Novelist",
    company: "弥雨迹文学工坊",
    location: "Xi'an / Remote",
    type: "Full-time",
    salary: "薪资面议",
    summary: "负责惊悚恐怖方向，打造高张力章节与心理压迫感。",
    summaryEn: "Craft high-tension horror fiction with psychological depth.",
    responsibilities: [
      "Design tension and pacing curves",
      "Write immersive atmosphere scenes",
      "Ensure suspense continuity across volumes"
    ],
    requirements: [
      "Skilled in suspense pacing",
      "Can avoid repetitive scare patterns",
      "Strong consistency in long stories"
    ]
  },
  {
    id: "azure-flame-novelist",
    title: "青焰小说家",
    titleEn: "Azure Flame Novelist",
    company: "弥雨迹文学工坊",
    location: "Guangzhou",
    type: "Internship",
    salary: "Internship allowance available",
    summary: "参与热血冒险题材创作，负责支线章节与角色补完。",
    summaryEn: "Assist adventure fiction production with side arcs and character beats.",
    responsibilities: [
      "Write side quests and short arcs",
      "Create character background snippets",
      "Join weekly writer room meetings"
    ],
    requirements: [
      "Literature or media related major",
      "Passion for adventure stories",
      "Can submit 6k+ words per week"
    ]
  },
  {
    id: "void-garden-novelist",
    title: "空庭小说家",
    titleEn: "Void Garden Novelist",
    company: "弥雨迹文学工坊",
    location: "Suzhou / Remote",
    type: "Part-time",
    salary: "薪资面议",
    summary: "创作轻科幻与日常融合题材，强调人物关系细节。",
    summaryEn: "Write slice-of-life sci-fi with nuanced relationship dynamics.",
    responsibilities: [
      "Develop character-centered episodes",
      "Balance tech concepts and daily life",
      "Refine prose readability and flow"
    ],
    requirements: [
      "Good at relational narratives",
      "Comfortable with light sci-fi ideas",
      "Strong self-editing skills"
    ]
  }
];

export function getJobById(id: string) {
  return jobs.find((job) => job.id === id);
}
