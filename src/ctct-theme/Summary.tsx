import { cn } from '@utils/cn';

const Summary = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) => (
  <div
    className={cn(
      '-mx-5 mb-10 px-5 text-lg text-gray-500 dark:text-gray-300',
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

export { Summary };
