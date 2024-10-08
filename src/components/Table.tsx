import { Card, CardHeader } from '@components/Card';
import { cn } from '@utils/cn';

const Table = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <Card className={cn('[&+&]:mt-6', className)} {...props}>
    <table className="w-full border-collapse border-spacing-0 mb-0">
      {children}
    </table>
  </Card>
);

const THead = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => <thead {...props} />;

const THeadRow = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={cn('border-none', className)} {...props}>
    {children}
  </tr>
);

const THeadCell = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLTableCellElement>) => (
  <CardHeader asChild>
    <th
      className={cn(
        `first:min-w-36 first:lg:min-w-48 first:whitespace-nowrap
          first:rounded-tl-md last:rounded-tr-md border-none text-sm text-left`,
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
}: React.HTMLAttributes<HTMLTableSectionElement>) => (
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
}: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={cn('border-gray-300 group', className)} {...props}>
    {children}
  </tr>
);

const TBodyCell = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLTableCellElement>) => (
  <td
    className={cn(
      'bg-white group-hover:bg-gray-50 border-none px-4 py-3',
      className,
    )}
    {...props}
  >
    {children}
  </td>
);

export { Table, THead, THeadRow, THeadCell, TBody, TBodyRow, TBodyCell };
