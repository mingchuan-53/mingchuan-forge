import Link from "next/link";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  status?: string;
  href?: string;
}

export default function ProjectCard({
  title,
  subtitle,
  description,
  status,
  href,
}: ProjectCardProps) {
  if (href) {
    return (
      <Link
        href={href}
        className="group block rounded-lg border border-border bg-surface p-6 transition-all hover:border-foreground/30 hover:shadow-sm"
      >
        <InnerContent {...{ title, subtitle, description, status }} />
      </Link>
    );
  }
  return (
    <div className="group block rounded-lg border border-border bg-surface p-6 transition-all hover:border-foreground/30 hover:shadow-sm">
      <InnerContent {...{ title, subtitle, description, status }} />
    </div>
  );
}

function InnerContent({
  title,
  subtitle,
  description,
  status,
}: {
  title: string;
  subtitle: string;
  description: string;
  status?: string;
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {subtitle}
          </p>
          <h3 className="mt-1.5 text-xl font-medium">{title}</h3>
        </div>
        {status && (
          <span className="shrink-0 rounded-full bg-accent-light/30 px-3 py-1 text-xs font-medium text-accent">
            {status}
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>
    </>
  );
}
