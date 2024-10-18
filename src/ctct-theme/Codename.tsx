import { cn } from '@utils/cn';

const codenameStyles = `inline-block m-0 p-0 bg-transparent border-none 
   text-sky-600 dark:text-sky-300 text-base font-semibold`;

const Codename = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'code'>) => (
  <code className={cn(codenameStyles, className)} {...props} />
);

export { Codename };
