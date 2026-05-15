import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";

const featuredProjects = [
  {
    title: "观念图",
    subtitle: "图谱模式",
    description: "在概念、领域、关系和立场中穿行。观察观念如何彼此牵连。",
    status: "规划中",
  },
  {
    title: "灵感漫游",
    subtitle: "漫游模式",
    description: "每日从知识库中随机抽取一段灵感。人总是围着那几个问题跳舞。",
    status: "规划中",
  },
  {
    title: "念头盒子",
    subtitle: "收集模式",
    description: "零散念头、一闪而过的观察——先存进来，等它们自己长出关联。",
    status: "规划中",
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
    </>
  );
}
