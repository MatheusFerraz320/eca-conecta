import { ComponentProps } from 'react';

interface SectionHeaderProps extends ComponentProps<'div'> {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  title,
  description,
  action,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end ${className ?? ''}`}
      {...props}
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-slate-500">{description}</p>
        )}
        <div className="mt-3 h-1 w-12 rounded-full bg-blue-600" />
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
