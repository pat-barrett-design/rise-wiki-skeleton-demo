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
                <Codename className="text-xs">{name}</Codename>
              </TBodyCell>
              <TBodyCell className="whitespace-nowrap [&>ul]:m-0 [&>ul]:list-none [&>ul]:pl-0">
                <ul>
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
  );
};

export { CssVarsTable };
