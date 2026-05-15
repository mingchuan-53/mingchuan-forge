import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于 — 明知川行",
  description: "关于明知川行和 Poiesis 锻造工坊。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">关于</h1>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
        <p>
          <strong className="text-foreground">明知川行</strong>是明川的个人品牌。
        </p>
        <p>
          这是一个知识锻造工坊。核心工具集叫 <strong className="text-foreground">Poiesis</strong>（希腊语"制作/诗"），是一套将原始想法锻造为成熟内容的约束系统。
        </p>
        <p>已有产出：</p>
        <ul className="list-inside list-disc space-y-1.5">
          <li><strong className="text-foreground">6 个装置</strong> — 升维台、溯源塔、锻造坊、卡片园、分发桥、意象铸画引擎</li>
          <li><strong className="text-foreground">12 篇长文</strong> — 涵盖感知、AI、创作、意象、算法等主题</li>
          <li><strong className="text-foreground">16 首诗</strong> — 诗意卡和诗选存档</li>
          <li><strong className="text-foreground">189 张知识卡片</strong> — 概念、洞察、技术、来源、诗意、主张、提示</li>
          <li><strong className="text-foreground">5 个 Topic 工作流</strong> — Point → Elevate → Trace → Frame → WeChat/XHS/Zhihu/Jike</li>
        </ul>
        <p>
          设计哲学：约束比指令诚实，方向比步骤长效。不追求全知，有些默契在对话中才能建立。
        </p>
      </div>
    </div>
  );
}
