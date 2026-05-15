import Link from "next/link";

interface WorkCardProps {
  title: string;
  date?: string;
  summary: string;
  href?: string;
  tags?: string[];
}

export default function WorkCard({
  title,
  date,
  summary,
  href,
  tags,
}: WorkCardProps) {
  if (href) {
    return (
      <Link
        href={href}
        className="group block border-b border-border py-6 last:border-none"
      >
        <WorkContent {...{ title, date, summary, tags }} />
      </Link>
    );
  }
  return (
    <div className="group block border-b border-border py-6 last:border-none">
      <WorkContent {...{ title, date, summary, tags }} />
    </div>
  );
}

function WorkContent({
  title,
  date,
  summary,
  tags,
}: {
  title: string;
  date?: string;
  summary: string;
  tags?: string[];
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1">
        <h3 className="text-lg font-medium group-hover:text-accent">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{summary}</p>
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-border/50 px-2.5 py-0.5 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {date && (
        <span className="shrink-0 text-sm text-muted">{date}</span>
      )}
    </div>
  );
}
