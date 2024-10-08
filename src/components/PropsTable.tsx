import { Code } from '@components/Code';
import {
  TBody,
  TBodyCell,
  TBodyRow,
  THead,
  THeadCell,
  THeadRow,
  Table,
} from '@components/Table';
import type * as React from 'react';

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

const RequiredMark = (
  <span className="relative -top-1 left-0.5 text-rose-600">*</span>
);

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
          const { name, type, defaultValue, required, description } = prop;
          return (
            <TBodyRow key={name}>
              <TBodyCell>
                <Code kind="propName">
                  {name}
                  {required ? RequiredMark : null}
                </Code>
              </TBodyCell>
              <TBodyCell>
                <Code>{type}</Code>
              </TBodyCell>
              <TBodyCell>
                {defaultValue ? <Code>{defaultValue}</Code> : '-'}
              </TBodyCell>
              <TBodyCell>{description}</TBodyCell>
            </TBodyRow>
          );
        })}
      </TBody>
    </Table>
  );
};

export { PropsTable };
