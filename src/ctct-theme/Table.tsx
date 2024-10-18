import { Card, CardHeader } from '@ctct-theme/Card';
import { cn } from '@utils/cn';

const Table = ({
  children,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) => (
  <Card {...props}>
    <table className="table w-full border-collapse border-spacing-0 mb-0">
      {children}
    </table>
  </Card>
);

const THead = ({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'thead'>) => <thead {...props} />;

const THeadRow = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'tr'>) => (
  <tr className={cn('border-none', className)} {...props}>
    {children}
  </tr>
);

const THeadCell = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'th'>) => (
  <CardHeader asChild>
    <th
      className={cn(
        `rounded-tl-none rounded-tr-none border-none text-sm text-left
          first:min-w-36 first:lg:min-w-48 first:whitespace-nowrap
          first:rounded-tl-md last:rounded-tr-md`,
        className,
      )}
      {...props}
    >
      {children}
    </th>
  </CardHeader>
);

const TBody = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'tbody'>) => (
  <tbody
    className={cn(
      'text-sm [&_tr:last-child>td:first-child]:rounded-bl-md [&_tr:last-child>td:last-child]:rounded-br-md',
      className,
    )}
    {...props}
  >
    {children}
  </tbody>
);

const TBodyRow = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'tr'>) => (
  <tr
    className={cn('border-gray-300 dark:border-neutral-600 group', className)}
    {...props}
  >
    {children}
  </tr>
);

const TBodyCell = ({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<'td'>) => (
  <td
    className={cn(
      'bg-white dark:bg-neutral-800 group-hover:bg-gray-50 dark:group-hover:bg-neutral-700 border-none px-4 py-3',
      className,
    )}
    {...props}
  >
    {children}
  </td>
);

export { Table, THead, THeadRow, THeadCell, TBody, TBodyRow, TBodyCell };
