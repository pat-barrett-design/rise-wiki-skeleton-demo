import { Code } from '@components/Code';
import { IconInfoCircle } from '@components/Icons';
import {
  TBody,
  TBodyCell,
  TBodyRow,
  THead,
  THeadCell,
  THeadRow,
  Table,
} from '@components/Table';
import * as Popover from '@radix-ui/react-popover';
import type * as React from 'react';

type CssVarDef = {
  name?: string;
  globalVars: string[];
  description?: string | React.ReactNode;
};

interface CssVarsTableProps extends React.HTMLAttributes<HTMLDivElement> {
  data: CssVarDef[];
}

const MoreInfo = (
  props: React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>,
): React.ReactElement => (
  <Popover.Root {...props}>
    <Popover.Trigger asChild>
      <button
        type="button"
        className="static left-2 w-5 h-5 ml-1 rounded-full inline-flex items-center justify-center"
        aria-label="See more info"
      >
        <IconInfoCircle className="w-5 h-5 text-gray-500" />
        <Popover.Content
          side="right"
          sideOffset={4}
          className="rounded-md p-3 bg-white shadow-[0_0_5px_rgba(0,0,0,0.3)] font-normal"
        >
          <Popover.Arrow
            width={12}
            height={6}
            className="drop-shadow-[0_0_5px_rgba(0,0,0,0.6)] [clip-path:inset(0_-10px_-10px_-10px)] fill-white"
          />
          {props.children}
        </Popover.Content>
      </button>
    </Popover.Trigger>
  </Popover.Root>
);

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
          <THeadCell className=" w-full">Description</THeadCell>
        </THeadRow>
      </THead>
      <TBody>
        {data.map((cssVar) => {
          const { name, globalVars, description } = cssVar;
          return (
            <TBodyRow key={name}>
              <TBodyCell>
                <Code kind="propName">{name}</Code>
              </TBodyCell>
              <TBodyCell className="whitespace-nowrap">
                <ul>
                  {globalVars?.map((themeVar) => (
                    <li key={themeVar}>
                      <Code kind="propName">{themeVar}</Code>
                    </li>
                  ))}
                </ul>
              </TBodyCell>
              <TBodyCell>{description}</TBodyCell>
            </TBodyRow>
          );
        })}
      </TBody>
    </Table>
  );
};

export { CssVarsTable };
