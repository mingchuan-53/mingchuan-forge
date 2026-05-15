import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";

export const metadata: Metadata = {
  title: "作品 — 明知川行",
  description: "明知川行的作品集，涵盖写作、工具和思考。",
};

const works = [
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
  {
    title: "语感棱镜：一种写作审美的量化尝试",
    date: "2026-02",
    summary: "当语感可以被描述、被讨论、被校准——写作就不只是天赋，而是一门可训练的技艺。",
    tags: ["写作", "审美"],
  },
];

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">作品</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
        三柱结构：生活系统、学习型输出、创新型输出。
      </p>
      <div className="mt-10 divide-y divide-border">
        {works.map((work) => (
          <WorkCard key={work.title} {...work} />
        ))}
      </div>
    </div>
  );
}
