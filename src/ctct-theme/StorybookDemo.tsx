import { Card, CardContent, CardHeader } from '@ctct-theme/Card';
import * as Collapsible from '@radix-ui/react-collapsible';
import { type SVGProps, useState } from 'react';
import type { RiseLibrary } from './types';

interface StorybookDemoProps extends React.ComponentPropsWithoutRef<'iframe'> {
  library?: RiseLibrary;
  storyId?: string;
  header?: React.ReactNode;
  iframeHeight?: string;
}

function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <title>plus</title>
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 5v14m-7-7h14"
      />
    </svg>
  );
}

function MinusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <title>minus</title>
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 12h14"
      />
    </svg>
  );
}

const STORYBOOK_URL =
  'https://rise-storybook.qa.rise.ctct.io/iframe.html?viewMode=story&id=';

const StorybookDemo = ({
  library = 'ui-core',
  storyId,
  header,
  iframeHeight,
  ...props
}: StorybookDemoProps) => {
  const url = `${STORYBOOK_URL}components-${library}-${storyId}`;
  const [open, setOpen] = useState(true);
  const tooltip = open ? 'collapse' : 'expand';
  const headerStyles = `flex items-center justify-between ${
    !open && 'rounded-b-md'
  }`;
  const iconStyles =
    'w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-300 group-hover:dark:text-neutral-300';
  const Icon = open ? MinusIcon : PlusIcon;

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} asChild>
      <Card>
        <Collapsible.Trigger asChild>
          <button type="button" className="w-full group" title={tooltip}>
            <CardHeader className={headerStyles}>
              {header}
              <Icon className={iconStyles} />
            </CardHeader>
          </button>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <CardContent className="px-1 bg-white">
            <iframe
              src={url}
              className="w-full"
              style={{ height: iframeHeight }}
              {...props}
            />
          </CardContent>
        </Collapsible.Content>
      </Card>
    </Collapsible.Root>
  );
};

export { StorybookDemo };
