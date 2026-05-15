import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "装置 — 明知川行",
  description: "明知川行的装置集，每个装置把一个领域变成一种界面。",
};

const projects = [
  {
    title: "观念图",
    subtitle: "图谱模式",
    description:
      "在概念、领域、关系和立场中穿行。适合从一个问题进入，观察观念如何彼此牵连。",
    status: "规划中",
  },
  {
    title: "灵感漫游",
    subtitle: "漫游模式",
    description:
      "每日从知识库中随机抽取一段灵感，以不同面貌呈现。人总是围着那几个问题跳舞。",
    status: "规划中",
  },
  {
    title: "作品廊",
    subtitle: "陈列模式",
    description:
      "长文、随笔、诗歌的集中陈列。按时间线和主题标签交叉索引。",
    status: "规划中",
  },
  {
    title: "锻造台",
    subtitle: "作者工具",
    description:
      "与个人知识库协同的写作与编译工具。把私人材料召回、重组、赋形。",
    status: "规划中",
  },
  {
    title: "念头盒子",
    subtitle: "收集模式",
    description:
      "零散念头、一闪而过的观察、尚未成型的观点——先存进来，等它们自己长出关联。",
    status: "规划中",
  },
  {
    title: "阅读锚点",
    subtitle: "追踪模式",
    description:
      "追踪前沿思想者的长期变化，把人物作为思想运动的锚点。追踪思想的去向，而非信息的来处。",
    status: "规划中",
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">装置</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
        一组可进入、可操作的知识装置。每个装置把一个领域变成一种界面。
      </p>
      <p className="mt-1 text-sm text-muted">
        装置不存储知识，而意在提供新的上下文。
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}
