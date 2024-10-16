import { cn } from '@utils/cn';

const Summary = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('text-lg text-slate-600', className)} {...props}>
    {children}
  </div>
);

export { Summary };
