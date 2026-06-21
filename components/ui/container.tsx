import { ComponentProps } from 'react';

export function Container({
  className,
  children,
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={`mx-auto w-full max-w-6xl px-4 ${className ?? ''}`}
      {...props}
    >
      {children}
    </div>
  );
}
