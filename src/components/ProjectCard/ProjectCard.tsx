import { useState } from "react";

interface UserCardProps {
  posterUrl: string;
  title: string;
  description: Array<string>;
  dateTime: string;
  technologies: Array<string>;
}

const tagStyles = [
  "bg-sage-soft text-sage-deep",
  "bg-rose-soft text-rose-deep",
  "bg-mist-soft text-mist-deep",
  "bg-sand-soft text-sand-deep",
  "bg-lilac-soft text-lilac-deep",
];

const ProjectCard = ({
  posterUrl,
  title,
  description = [],
  dateTime,
  technologies = [],
}: UserCardProps) => {
  const [failed, setFailed] = useState(false);

  return (
    <article className="group flex flex-col rounded-card border border-line bg-card p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden rounded-soft bg-linear-to-br from-sage-soft via-paper to-rose-soft">
        {posterUrl && !failed ? (
          <img
            src={posterUrl}
            alt={title}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-4xl font-medium text-sage-deep/40">
            {title.slice(0, 1)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-base font-semibold">{title}</h2>
          <time className="shrink-0 text-xs text-ink-mute">{dateTime}</time>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {description.join("，")}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {technologies.map((tag, index) => (
            <span
              key={index}
              className={`rounded-full px-2.5 py-1 text-xs ${
                tagStyles[index % tagStyles.length]
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
