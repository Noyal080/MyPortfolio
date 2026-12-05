export default function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: string;
}) {
  return (
    <div className="mb-10 flex items-center gap-4 md:mb-16" data-reveal>
      <span className="label text-accent">{index}</span>
      <span data-line className="h-px w-10 bg-line" />
      <span className="label">{children}</span>
    </div>
  );
}
