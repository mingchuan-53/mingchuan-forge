import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于 — 明知川行",
  description: "关于明知川行。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">关于</h1>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
        <p>
          <strong className="text-foreground">明知川行</strong>，明川的个人站点。
        </p>
        <p>
          这是一个锻造工坊。把想法排列、塑形、碰撞，直到冒出动笔前没想到的东西。
        </p>
        <p>这里有三种事物：</p>
        <ul className="list-inside list-disc space-y-1.5">
          <li><strong className="text-foreground">装置</strong> — 可进入、可操作的知识工具</li>
          <li><strong className="text-foreground">作品</strong> — 锻造完成的文字</li>
          <li><strong className="text-foreground">念头</strong> — 尚未成型的，先存着</li>
        </ul>
        <p>不必从头开始，从中间穿行。</p>
      </div>
    </div>
  );
}
