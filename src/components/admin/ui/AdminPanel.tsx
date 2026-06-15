interface AdminPanelProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function AdminPanel({
  title,
  description,
  action,
  children,
}: AdminPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-steel-900">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-steel-500">{description}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
