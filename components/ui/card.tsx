import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ padding = 'md', hover = true, className, children, ...props }, ref) => {
    const paddings = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    return (
      <div
        ref={ref}
        className={`rounded-xl border border-slate-200 bg-white shadow-card transition-all duration-300 ${
          hover
            ? 'hover:-translate-y-0.5 hover:shadow-card-hover'
            : ''
        } ${paddings[padding]} ${className ?? ''}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = 'Card';
