type SectionLabelProps = {
  index: string;
  title: string;
  meta?: string;
};

export function SectionLabel({ index, title, meta }: SectionLabelProps) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-4 border-t border-foreground pt-4">
      <h2 className="font-mono text-[0.7rem] tracking-[0.2em] uppercase">
        {index} / {title}
      </h2>
      {meta ? (
        <p className="font-mono text-[0.7rem] tracking-[0.14em] text-muted-foreground uppercase">
          {meta}
        </p>
      ) : null}
    </div>
  );
}
