import { Code } from '@components/Code';
import { MoreInfo } from '@components/MoreInfo';
import {
  TBody,
  TBodyCell,
  TBodyRow,
  THead,
  THeadCell,
  THeadRow,
  Table,
} from '@components/Table';
import { checkForMd } from '@utils/checkForMd';

type CssVarDef = {
  name?: string;
  globalVars: string[];
  description?: React.ReactNode;
};

interface CssVarsTableProps extends React.ComponentPropsWithoutRef<'div'> {
  data: CssVarDef[];
}

const CssVarsTable = ({ data, ...props }: CssVarsTableProps) => {
  return (
    <Table {...props}>
      <THead>
        <THeadRow>
          <THeadCell>
            <div className="flex items-center">
              Local{' '}
              <MoreInfo>Use for localized one-off customization.</MoreInfo>
            </div>
          </THeadCell>
          <THeadCell>
            <div className="flex items-center">
              Global{' '}
              <MoreInfo>
                Use for global customization across all instances.
              </MoreInfo>
            </div>
          </THeadCell>
          <THeadCell className="w-full">Description</THeadCell>
        </THeadRow>
      </THead>
      <TBody>
        {data.map((cssVar) => {
          const { name, globalVars, description } = cssVar;
          return (
            <TBodyRow key={name}>
              <TBodyCell>
                <Code kind="name" className="text-xs">
                  {name}
                </Code>
              </TBodyCell>
              <TBodyCell className="whitespace-nowrap">
                <ul>
                  {globalVars?.map((themeVar) => (
                    <li key={themeVar}>
                      <Code kind="name" className="text-xs">
                        {themeVar}
                      </Code>
                    </li>
                  ))}
                </ul>
              </TBodyCell>
              <TBodyCell className="[&_code]:m-px [&_code]:text-xs">
                {checkForMd(description)}
              </TBodyCell>
            </TBodyRow>
          );
        })}
      </TBody>
    </Table>
  );
};

export { CssVarsTable };
