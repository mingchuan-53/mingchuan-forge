import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";

export const metadata: Metadata = {
  title: "作品 — 明知川行",
  description: "明知川行的作品集。",
};

const works = [
  {
    title: "当我们谈论方向时我们在谈论什么",
    date: "即将发布",
    summary: "方向不是地图，是指北针。不是路线，是排除法。知道自己不去哪里，比知道自己去哪里更接近方向。",
    tags: ["随笔"],
  },
  {
    title: "信息的饱食与饥饿",
    date: "即将发布",
    summary: "我们不是信息过载，是意义不足。刷不完的信息流和填不满的意义感，是同一种饥饿的两张面孔。",
    tags: ["随笔", "认知"],
  },
  {
    title: "工具与手艺的边界",
    date: "即将发布",
    summary: "当工具越来越聪明，手艺人的价值在哪里。边界不在工具能做什么，而在你用它来追问什么。",
    tags: ["随笔", "工具"],
  },
];

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">作品</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
        文字是思想的锻造产物。
      </p>
      <div className="mt-10 divide-y divide-border">
        {works.map((work) => (
          <WorkCard key={work.title} {...work} />
        ))}
      </div>
    </div>
  );
}
