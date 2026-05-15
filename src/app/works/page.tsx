import type { Metadata } from "next";
import WorkCard from "@/components/WorkCard";

export const metadata: Metadata = {
  title: "作品 — 明知川行",
  description: "明知川行的作品集，涵盖长文、诗歌、笔记。",
};

const essays = [
  {
    title: "虽然我们很难自己把自己憋死，但憋气并不舒服",
    date: "2026-05",
    summary: "Aesthetics 和 Anaesthetics 只差一个否定前缀。刷视频停下来的瞬间，就是感知的边界。",
    tags: ["感知", "信息", "公众号"],
  },
  {
    title: "宇宙是汤圆皮，我们是馅料，而且它正在流口水",
    date: "2026-05",
    summary: "如果宇宙是一颗汤圆，我们是馅料——那此刻的你是已经熟了还是正在被煮。Aleph 式的反转。",
    tags: ["诗", "创作主权", "公众号"],
  },
  {
    title: "普罗米修斯作为神的最后使命",
    date: "2026-05",
    summary: "普罗米修斯的故事不止是盗火。神最后能做的事情，是把火重新藏起来。",
    tags: ["意象", "神话", "长文"],
  },
  {
    title: "换行分页与砍向庸碌的一刀",
    date: "2026-05",
    summary: "人类依赖块状的确定性活着。换行、分页、标点——这些形式本身就在对抗混沌。",
    tags: ["意象", "写作", "长文"],
  },
  {
    title: "当 AI 听说我是天地间皮薄馅大的流心",
    date: "2026-05",
    summary: "AI 能写出及格的文章，但有些东西只有皮薄馅大的流心才写得出来。",
    tags: ["AI", "写作", "长文"],
  },
  {
    title: "我们的一生不该是算法下的漫长假日",
    date: "2026-05",
    summary: "算法推荐延长了我们的假日，也偷走了我们离开假日的决心。",
    tags: ["算法", "社会", "长文"],
  },
  {
    title: "赛博文青不会跳进虚掩的赛博空隙",
    date: "2026-05",
    summary: "数字化时代的文艺青年，在一个个虚掩的入口前驻足，然后划走。",
    tags: ["赛博", "文化", "长文"],
  },
  {
    title: "你的语言是什么版本",
    date: "2026-05",
    summary: "语言不只是工具。语言的版本号，决定了你能看到什么、说不说什么。",
    tags: ["语言", "认知", "长文"],
  },
  {
    title: "午后千字游同时签自由",
    date: "2026-05",
    summary: "午后千字的漫游写作，用笔尖在纸上签下一份自由宣言。",
    tags: ["写作", "随笔"],
  },
  {
    title: "应该怎么体面地告诉你我需要你的钱",
    date: "2026-05",
    summary: "关于创作定价、付费和价值认知的一场坦诚对话。",
    tags: ["创作", "商业", "随笔"],
  },
  {
    title: "树后的月亮其实是云后月亮派来的使者",
    date: "2026-05",
    summary: "月亮穿过树梢，云层，和我们的眼睛——谁是使者，谁是接收者。",
    tags: ["意象", "诗意", "长文"],
  },
];

const poems = [
  { title: "当宇宙看向我", date: "2026-05", summary: "", tags: ["诗"] },
  { title: "见青山", date: "2026-05", summary: "", tags: ["诗"] },
  { title: "我是皮薄馅大的流心", date: "2026-05", summary: "", tags: ["诗"] },
  { title: "在上海换乘的夜里", date: "2026-05", summary: "", tags: ["诗"] },
  { title: "热油煎蛋", date: "2026-05", summary: "", tags: ["诗"] },
  { title: "一线铁", date: "2026-05", summary: "", tags: ["诗"] },
];

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">作品</h1>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
        三柱结构：生活系统、学习型输出、创新型输出。
      </p>

      <h2 className="mt-14 text-xl font-medium">长文</h2>
      <div className="mt-6 divide-y divide-border">
        {essays.map((work) => (
          <WorkCard key={work.title} {...work} />
        ))}
      </div>

      <h2 className="mt-14 text-xl font-medium">诗</h2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {poems.map((poem) => (
          <div
            key={poem.title}
            className="rounded-lg border border-border bg-surface p-4"
          >
            <p className="text-sm font-medium">{poem.title}</p>
            {poem.date && (
              <p className="mt-1 text-xs text-muted">{poem.date}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
