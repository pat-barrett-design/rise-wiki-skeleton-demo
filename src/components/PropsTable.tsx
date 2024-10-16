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
    className="relative -top-1 left-0.5 text-rose-600 cursor-help"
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
          <THeadCell>Prop</THeadCell>
          <THeadCell>Type</THeadCell>
          <THeadCell>Default</THeadCell>
          <THeadCell className="lg:w-[360px]">Description</THeadCell>
        </THeadRow>
      </THead>
      <TBody>
        {data.map((prop) => {
          const { name, type, typeMore, defaultValue, required, description } =
            prop;

          const DefaultValue = defaultValue ? (
            <Code>{checkForMd(defaultValue)}</Code>
          ) : (
            '-'
          );

          const TypeMore = typeMore && (
            <MoreInfo>
              <Code>{checkForMd(typeMore)}</Code>
            </MoreInfo>
          );

          return (
            <TBodyRow key={name}>
              <TBodyCell>
                <Code kind="name" className="text-xs">
                  {name}
                  {required && RequiredMark}
                </Code>
              </TBodyCell>
              <TBodyCell>
                <div className="flex items-center">
                  <Code>{type}</Code>
                  {TypeMore}
                </div>
              </TBodyCell>
              <TBodyCell>{DefaultValue}</TBodyCell>
              <TBodyCell className="[&_code]:m-px [&_code]:text-xs [&_code]:py-0.5">
                {checkForMd(description)}
              </TBodyCell>
            </TBodyRow>
          );
        })}
      </TBody>
    </Table>
  );
};

export { PropsTable };
