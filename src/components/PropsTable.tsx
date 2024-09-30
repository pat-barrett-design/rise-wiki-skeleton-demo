import * as React from 'react';
import { Code } from '@components/Code';
import { Table, THead, THeadRow, THeadCell, TBody, TBodyRow, TBodyCell } from '@components/Table';

type PropDef = {
  name?: string;
  type?: string;
  typeSimple?: string;
  defaultValue?: string | boolean;
  required?: boolean;
  description?: string | React.ReactNode;
};

interface PropsTableProps extends React.HTMLAttributes<HTMLDivElement> {
  data: PropDef[];
}

const RequiredMark = <span className="relative -top-1 left-0.5 text-rose-600">*</span>;

const PropsTable = ({ data, ...props }: PropsTableProps) => {
  return (
    <Table {...props}>
      <THead>
        <THeadRow>
          <THeadCell>Name</THeadCell>
          <THeadCell>Type</THeadCell>
          <THeadCell>Default</THeadCell>
          <THeadCell>Description</THeadCell>
        </THeadRow>
      </THead>
      <TBody>
        {data.map((prop) => {
          const { name, type, typeSimple, defaultValue, required, description } = prop;
          const formattedTypes = type.replace(/\|/g, '|');
          const typeCell = typeSimple ? (
            <Code>{typeSimple}</Code>
          ) : (
            <Code dangerouslySetInnerHTML={{ __html: formattedTypes }} />
          );

          return (
            <TBodyRow>
              <TBodyCell>
                <Code kind="propName">
                  {name}
                  {required ? RequiredMark : null}
                </Code>
              </TBodyCell>
              <TBodyCell>{typeCell}</TBodyCell>
              <TBodyCell>{defaultValue ? <Code>{defaultValue}</Code> : '-'}</TBodyCell>
              <TBodyCell>{description}</TBodyCell>
            </TBodyRow>
          );
        })}
      </TBody>
    </Table>
  );
};

export { PropsTable };
