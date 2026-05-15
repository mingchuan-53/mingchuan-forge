import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import WorkCard from "@/components/WorkCard";
import Link from "next/link";

const featuredProjects = [
  {
    title: "升维台",
    subtitle: "认知工具",
    description: "把任意原始内容处理为「一页分析」——独立自洽的认知产物。",
    status: "活跃",
  },
  {
    title: "溯源塔",
    subtitle: "研究工具",
    description: "给一个核心观点，向上追溯理论源头和思想谱系，向内还原上下文和演化脉络。",
    status: "活跃",
  },
  {
    title: "锻造坊",
    subtitle: "写作工具",
    description: "把分析变成有人读的文字——并在过程中产生新的发现。",
    status: "即将推出",
  },
];

const featuredWorks = [
  {
    title: "GPT 时刻之后，写作还值得学吗",
    date: "2026-04",
    summary: "当 AI 能写出及格的文章，写作的价值在哪里。从工具到思维方式，重新理解写作。",
    tags: ["写作", "AI"],
  },
  {
    title: "知识锻造：从输入到输出的系统思考",
    date: "2026-03",
    summary: "Poiesis 系统的设计哲学：约束比指令诚实，方向比步骤长效。",
    tags: ["方法论", "系统设计"],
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
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
