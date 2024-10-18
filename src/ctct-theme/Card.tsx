import { Slot } from '@radix-ui/react-slot';
import { checkForMd } from '@utils/checkForMd';
import { cn } from '@utils/cn';

interface CardProps extends React.ComponentPropsWithoutRef<'div'> {
  header?: React.ReactNode;
}

const Card = ({ header, className, children, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        '[&+&]:mt-6 [&+p]:mt-6 [&+.theme-admonition]:mt-6 border rounded-md border-gray-300 dark:border-neutral-600',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({
  asChild = false,
  className,
  children,
  ...props
}: { asChild?: boolean } & React.ComponentPropsWithoutRef<'div'>) => {
  const Comp = asChild ? Slot : 'div';

  return (
    <Comp
      className={cn(
        'rounded-t-md px-4 py-3 bg-gray-100 dark:bg-zinc-700 border-b border-gray-300 dark:border-neutral-600 text-gray-600 dark:text-white font-semibold',
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
};

const CardContent = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) => (
  <div className={cn('rounded-b-md', className)} {...props}>
    {checkForMd(children)}
  </div>
);

export { Card, CardContent, CardHeader };
