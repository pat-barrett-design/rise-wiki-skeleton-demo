import { Codename } from '@ctct-theme/Codename';
import { MoreInfo } from '@ctct-theme/MoreInfo';
import {
  TBody,
  TBodyCell,
  TBodyRow,
  THead,
  THeadCell,
  THeadRow,
  Table,
} from '@ctct-theme/Table';
import { checkForMd } from '@utils/checkForMd';

type CssVarDef = {
  localVar?: string;
  globalVars: string[];
  description?: React.ReactNode;
};

interface CssVarsTableProps extends React.ComponentPropsWithoutRef<'div'> {
  data: CssVarDef[];
}

const CssVarsTable = ({ data, ...props }: CssVarsTableProps) => (
  <>
    <p>
      For more information about how to use these CSS variables, refer to our{' '}
      <a href="/pages/rise/rise-wiki/rise-design-system/getting-started/theming">
        Theming
      </a>{' '}
      documentation.
    </p>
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
          const { localVar, globalVars, description } = cssVar;
          return (
            <TBodyRow key={localVar}>
              <TBodyCell>
                <Codename className="text-xs">{localVar}</Codename>
              </TBodyCell>
              <TBodyCell className="whitespace-nowrap">
                <ul className="vars-list [&.vars-list]:m-0 [&.vars-list]:list-none [&.vars-list]:pl-0">
                  {globalVars?.map((themeVar) => (
                    <li key={themeVar}>
                      <Codename className="text-xs">{themeVar}</Codename>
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
  </>
);

export { CssVarsTable };
