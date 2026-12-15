import type { Labels } from "../../types/data";

interface WritingSectionProps {
  labels: Labels["writing"];
  hatenaCount: number;
  zennCount: number;
  tilCategories: number;
  hatenaUrl: string;
  zennUrl: string;
}

export const WritingSection = ({
  labels,
  hatenaCount,
  zennCount,
  tilCategories,
  hatenaUrl,
  zennUrl,
}: WritingSectionProps) => {
  const stats = [
    { label: labels.hatena, unit: labels.articles, count: `${hatenaCount}+`, href: hatenaUrl },
    { label: "Zenn", unit: labels.articles, count: `${zennCount}`, href: zennUrl },
    {
      label: "TIL",
      unit: labels.categories,
      count: `${tilCategories}+`,
      href: "https://github.com/kokoichi206/til",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <a
          key={stat.label}
          href={stat.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 text-center transition-colors hover:border-sakura-400/30"
        >
          <span className="text-3xl font-bold text-sakura-400">{stat.count}</span>
          <span className="mt-1 text-xs text-neutral-500">{stat.unit}</span>
          <span className="mt-2 text-sm text-neutral-300 group-hover:text-sakura-400 transition-colors">
            {stat.label}
          </span>
        </a>
      ))}
    </div>
  );
};
