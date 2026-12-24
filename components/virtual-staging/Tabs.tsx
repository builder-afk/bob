import Link from "next/link";

interface TabsProps {
  label: string;
  tabs: { slug: string; label: string }[];
  active: string;
  /** Leave out to make each tab a link to its own page. */
  onSelect?: (slug: string) => void;
}

/** The rooms. */
export default function Tabs({ label, tabs, active, onSelect }: TabsProps) {
  const className = (slug: string) =>
    `-mb-px border-b-2 py-3 text-[14px] font-semibold transition-colors ${
      slug === active ? "border-[#F26522] text-gray-900" : "border-transparent text-gray-600 hover:text-gray-900"
    }`;

  if (onSelect) {
    return (
      <div role="group" aria-label={label} className="flex flex-wrap gap-x-6">
        {tabs.map((tab) => (
          <button key={tab.slug} type="button" aria-pressed={tab.slug === active} onClick={() => onSelect(tab.slug)} className={className(tab.slug)}>
            {tab.label}
          </button>
        ))}
      </div>
    );
  }
  return (
    <nav aria-label={label} className="flex flex-wrap gap-x-6">
      {tabs.map((tab) => (
        <Link
          key={tab.slug}
          href={`/virtual-staging/category/${tab.slug}`}
          aria-current={tab.slug === active ? "page" : undefined}
          className={className(tab.slug)}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
