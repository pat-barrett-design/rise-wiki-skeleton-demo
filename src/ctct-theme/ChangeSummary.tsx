import {
  TBody,
  TBodyCell,
  TBodyRow,
  THeadCell,
  Table,
} from '@ctct-theme/Table';
import { checkForMd } from '@utils/checkForMd';
import { Codename } from './Codename';
import { type RiskLevel, RiskTag } from './RiskTag';

const DOCS_URL =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:3333/pages/rise/rise-wiki/design-system'
    : 'https://github.roving.com/pages/rise/rise-wiki/design-system';

interface ChangeSummaryProps extends React.ComponentPropsWithoutRef<'div'> {
  scope: string;
  risk: RiskLevel;
  change?: string;
  docs?: string;
}

const headerClasses =
  'first:min-w-[auto] first:lg:min-w-[auto] first:w-32 first:lg:w-32';
const nameSize = 'text-sm';

const ChangeSummary = ({
  scope,
  change,
  risk,
  docs,
  children,
  className,
  ...props
}: ChangeSummaryProps) => {
  const Scope = docs ? (
    <Codename href={`${DOCS_URL}/${docs}`} className={nameSize}>
      {scope}
    </Codename>
  ) : (
    <Codename className={nameSize}>{scope}</Codename>
  );

  return (
    <Table className={className} {...props}>
      <TBody>
        <TBodyRow>
          <THeadCell className={headerClasses}>Scope</THeadCell>
          <TBodyCell>{Scope}</TBodyCell>
        </TBodyRow>
        <TBodyRow>
          <THeadCell className={headerClasses}>Risk</THeadCell>
          <TBodyCell>
            <RiskTag level={risk} />
          </TBodyCell>
        </TBodyRow>
        <TBodyRow>
          <THeadCell className={headerClasses}>Summary</THeadCell>
          <TBodyCell>{checkForMd(children ? children : change)}</TBodyCell>
        </TBodyRow>
      </TBody>
    </Table>
  );
};

export { ChangeSummary };
