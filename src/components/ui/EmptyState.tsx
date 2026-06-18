import { ReactNode } from "react";

export function EmptyState({
  action,
  title,
}: {
  action?: ReactNode;
  title: string;
}) {
  return (
    <div className="rounded-md border border-dashed border-line bg-white px-6 py-10 text-center">
      <p className="text-sm text-slate-600">{title}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
