import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于 — 明知川行",
  description: "关于明知川行和锻造工坊。",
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
          这是一个知识锻造工坊。核心工具集叫 Poiesis（希腊语"制作/诗"），是一套将原始想法锻造为成熟内容的约束系统。
        </p>
        <p>
          这里有三类产出：
        </p>
        <ul className="list-inside list-disc space-y-1.5">
          <li><strong className="text-foreground">装置</strong> — 可进入、可操作的知识工具，每个装置把一个领域变成一种界面</li>
          <li><strong className="text-foreground">作品</strong> — 锻造完成的文字：长文、笔记、随笔</li>
          <li><strong className="text-foreground">卡片</strong> — 知识原子，独立自洽，按关联生长</li>
        </ul>
        <p>
          系统的设计哲学：约束比指令诚实，方向比步骤长效。不追求全知，有些默契在对话中才能建立。
        </p>
        <p>
          联系：<a href="mailto:hi@mingchuan.me" className="text-accent underline underline-offset-2 hover:text-foreground">hi@mingchuan.me</a>
        </p>
      </div>
    </div>
  );
}
