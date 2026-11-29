import { STATUS_DESCRIPTION, STATUS_LABEL, type ProjectStatus } from "@/lib/content";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="status" data-status={status} title={STATUS_DESCRIPTION[status]}>
      <span className="glyph" aria-hidden="true" />
      <span>
        <span className="visually-hidden">Status: </span>
        {STATUS_LABEL[status]}
      </span>
    </span>
  );
}

export function StatusLegend() {
  const all: ProjectStatus[] = ["proposed", "in-progress", "tested", "released"];
  return (
    <div className="status-legend" aria-label="Project status key">
      {all.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  );
}
