export function SectionHead({
  index,
  label,
  title,
  description,
  id,
}: {
  index?: string;
  label: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <span className="label">
          {index && <span className="idx">{index}</span>}
          {label}
        </span>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}
