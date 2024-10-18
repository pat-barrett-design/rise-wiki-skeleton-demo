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

type PropDef = {
  name: string;
  type: string;
  typeMore?: string;
  defaultValue?: string | boolean;
  required?: boolean;
  description?: React.ReactNode;
};

interface PropsTableProps extends React.ComponentPropsWithoutRef<'div'> {
  data: PropDef[];
}

const RequiredMark = (
  <span
    className="relative -top-1 left-0.5 text-rose-600 dark:text-rose-500 cursor-help"
    title="required"
  >
    *
  </span>
);

const PropsTable = ({ data, ...props }: PropsTableProps) => {
  return (
    <Table {...props}>
      <THead>
        <THeadRow>
          <THeadCell className="lg:w-52">Prop</THeadCell>
          <THeadCell>Type</THeadCell>
          <THeadCell>Default</THeadCell>
          <THeadCell className="lg:w-[360px]">Description</THeadCell>
        </THeadRow>
      </THead>
      <TBody>
        {data.map((prop) => {
          const { name, type, typeMore, defaultValue, required, description } =
            prop;

          const codeBlockStyles = 'inline-block px-2 py-1 text-xs';

          const DefaultValue = defaultValue ? (
            <code className={codeBlockStyles}>{checkForMd(defaultValue)}</code>
          ) : (
            '-'
          );

          const TypeMore = typeMore && (
            <MoreInfo>
              <code className={codeBlockStyles}>{checkForMd(typeMore)}</code>
            </MoreInfo>
          );

          return (
            <TBodyRow key={name}>
              <TBodyCell>
                <Codename className="text-xs">
                  {name}
                  {required && RequiredMark}
                </Codename>
              </TBodyCell>
              <TBodyCell>
                <div className="flex items-center">
                  <code className={codeBlockStyles}>{type}</code>
                  {TypeMore}
                </div>
              </TBodyCell>
              <TBodyCell>{DefaultValue}</TBodyCell>
              <TBodyCell>{checkForMd(description)}</TBodyCell>
            </TBodyRow>
          );
        })}
      </TBody>
    </Table>
  );
};

export { PropsTable };
