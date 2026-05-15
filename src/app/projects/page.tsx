import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "装置 — 明知川行",
  description: "明知川行的装置集，每个装置把一个领域变成一种界面。",
};

const projects = [
  {
    title: "升维台",
    subtitle: "认知工具",
    description:
      "把任意原始内容处理为「一页分析」——独立自洽的认知产物。工具箱内置提取、重构、连接、检验、浓缩、命名、张拉等认知操作，模型自主选择、复合、链式使用。",
    status: "活跃",
    href: "/projects/elevate",
  },
  {
    title: "溯源塔",
    subtitle: "研究工具",
    description:
      "给一个核心观点、概念或断言，向上追溯它的理论源头和思想谱系，向内还原它的上下文和演化脉络，向外延伸它的边界和争议。最终产出一份完整的溯源报告。",
    status: "活跃",
    href: "/projects/trace",
  },
  {
    title: "锻造坊",
    subtitle: "写作工具",
    description:
      "把分析/调研变成有人读的文字——并在过程中产生新的发现。写作不是转译——是把想法排列、塑形、碰撞，直到冒出动笔前没想到的东西。",
    status: "即将推出",
  },
  {
    title: "卡片园",
    subtitle: "知识库",
    description:
      "概念卡、洞察卡、来源卡、诗意卡、提示卡、技术卡……一张张独立自洽的知识原子，按关联生长。",
    status: "规划中",
  },
  {
    title: "分发桥",
    subtitle: "适配工具",
    description:
      "同一篇内容适配到公众号、小红书、知乎、即刻等不同平台。不改核心洞察，只做平台语法的转译。",
    status: "规划中",
  },
  {
    title: "灵感日报",
    subtitle: "漫游工具",
    description:
      "私有知识库漫游，每日从卡片和对话中随机抽取一段灵感，以不同面貌呈现。",
    status: "规划中",
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">装置</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
        世界之窗不是文章目录，而是一组可进入、可操作的知识装置。
        每个装置都把一种问题变成一种界面。
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}
