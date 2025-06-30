import {
  TBody,
  TBodyCell,
  TBodyRow,
  THeadCell,
  Table,
} from '@ctct-theme/Table';
import { cn } from '@utils/cn';
import type { RiseLibrary } from './types';

interface MetaTableProps extends React.ComponentPropsWithoutRef<'div'> {
  name: string;
  library?: RiseLibrary;
  importList?: string[];
}

const MetaTable = ({
  name,
  library = 'ui-core',
  importList = [name],
  className,
  ...props
}: MetaTableProps) => {
  const namespace = '@ctct';
  const headerClasses =
    'first:min-w-24 first:lg:min-w-24 first:rounded-tl-none';
  return (
    <Table className={cn('inline-flex', className)} {...props}>
      <TBody>
        <TBodyRow>
          <THeadCell className={headerClasses}>Library</THeadCell>
          <TBodyCell>
            <code>
              {namespace}/{library}
            </code>
          </TBodyCell>
        </TBodyRow>
        <TBodyRow>
          <THeadCell className={headerClasses}>Usage</THeadCell>
          <TBodyCell>
            <code className="inline-block">
              import &#123;&nbsp;
              {[...importList].sort().map((imp, index) => (
                <span key={index}>
                  {imp}
                  {index < importList.length - 1 && ', '}
                </span>
              ))}
              &nbsp;&#125; from '{namespace}/{library}';
            </code>
          </TBodyCell>
        </TBodyRow>
      </TBody>
    </Table>
  );
};

export { MetaTable };
