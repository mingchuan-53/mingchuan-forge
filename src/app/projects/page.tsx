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
      "把任意原始内容处理为「一页分析」——独立自洽的认知产物。工具箱内置提取、重构、连接、检验、浓缩、命名、张拉等认知操作，模型自主选择、复合、链式使用。已产出 5 个 Topic 的结构化分析。",
    status: "活跃",
  },
  {
    title: "溯源塔",
    subtitle: "研究工具",
    description:
      "给一个核心观点、概念或断言，向上追溯它的理论源头和思想谱系，向内还原它的上下文和演化脉络，向外延伸它的边界和争议。已追踪 An之门、皮薄馅大、审美链式反应等多个概念的演化脉络。",
    status: "活跃",
  },
  {
    title: "锻造坊",
    subtitle: "写作工具",
    description:
      "把分析/调研变成有人读的文字——并在过程中产生新的发现。写作不是转译——是把想法排列、塑形、碰撞，直到冒出动笔前没想到的东西。已产出 2 篇公众号定稿、10 篇长文。",
    status: "活跃",
  },
  {
    title: "卡片园",
    subtitle: "知识库",
    description:
      "189 张知识原子。概念卡（66）、技术卡（36）、洞察卡（19）、来源卡（15）、诗意卡（11）、主张卡（8）、提示卡（7）。每一张独立自洽，按关联生长。",
    status: "活跃",
  },
  {
    title: "分发桥",
    subtitle: "适配工具",
    description:
      "同一篇内容适配到公众号、小红书、知乎、即刻等不同平台。不改核心洞察，只做平台语法的转译。已打通 WeChat / XHS / Zhihu / Jike 四条管线。",
    status: "活跃",
  },
  {
    title: "意象铸画引擎",
    subtitle: "视觉工具",
    description:
      "从文字概念出发，生成高审美覆盖面的概念封面图。与写作管线联动，为每篇输出匹配视觉意象。",
    status: "活跃",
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
