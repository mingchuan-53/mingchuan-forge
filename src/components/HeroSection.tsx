import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          明知川行
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          一个锻造工坊。把想法排列、塑形、碰撞，直到冒出动笔前没想到的东西。
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/projects"
            className="rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            浏览装置
          </Link>
          <Link
            href="/works"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground"
          >
            阅读作品
          </Link>
        </div>
      </div>
    </section>
  );
}
