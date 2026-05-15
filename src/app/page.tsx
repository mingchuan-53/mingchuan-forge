import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import WorkCard from "@/components/WorkCard";
import Link from "next/link";

const featuredProjects = [
  {
    title: "升维台",
    subtitle: "认知工具",
    description: "把任意原始内容处理为「一页分析」——独立自洽的认知产物。已产出 5 个 Topic 的结构化分析。",
    status: "活跃",
  },
  {
    title: "溯源塔",
    subtitle: "研究工具",
    description: "给一个核心观点，向上追溯理论源头和思想谱系。已追踪 An之门、皮薄馅大等多个概念脉络。",
    status: "活跃",
  },
  {
    title: "锻造坊",
    subtitle: "写作工具",
    description: "把分析变成有人读的文字。已产出 2 篇公众号定稿、10 篇长文、16 首诗。",
    status: "活跃",
  },
  {
    title: "卡片园",
    subtitle: "知识库",
    description: "189 张知识原子：66 张概念卡、36 张技术卡、19 张洞察卡、15 张来源卡。",
    status: "活跃",
  },
];

const featuredWorks = [
  {
    title: "虽然我们很难自己把自己憋死，但憋气并不舒服",
    date: "2026-05",
    summary: "Aesthetics 和 Anaesthetics 只差一个否定前缀。刷视频停下来的瞬间，就是感知的边界。",
    tags: ["感知", "信息"],
  },
  {
    title: "宇宙是汤圆皮，我们是馅料，而且它正在流口水",
    date: "2026-05",
    summary: "如果宇宙是一颗汤圆，我们是馅料——Aleph 式的反转，关于创作主权的追问。",
    tags: ["诗", "创作主权"],
  },
  {
    title: "换行分页与砍向庸碌的一刀",
    date: "2026-05",
    summary: "人类依赖块状的确定性活着。换行、分页、标点——这些形式本身就在对抗混沌。",
    tags: ["意象", "写作"],
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-medium">装置</h2>
          <Link
            href="/projects"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            查看全部 →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-medium">最新作品</h2>
          <Link
            href="/works"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            查看全部 →
          </Link>
        </div>
        <div className="mt-8 divide-y divide-border">
          {featuredWorks.map((work) => (
            <WorkCard key={work.title} {...work} />
          ))}
        </div>
      </section>
    </>
  );
}
