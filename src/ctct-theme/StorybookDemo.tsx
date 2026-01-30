import { Card, CardContent, CardHeader } from '@ctct-theme/Card';
import { IconExternalLink, IconMinus, IconPlus } from '@ctct-theme/Icons';
import * as Collapsible from '@radix-ui/react-collapsible';
import { getStorybookUrl } from '@utils/getStorybookUrl';
import { useState } from 'react';
import type { RiseLibrary } from './types';

const SANDBOX_URL = 'http://localhost:4200';

const storybookUrl = `${getStorybookUrl()}/iframe.html?viewMode=story&id=`;

interface StorybookDemoProps extends React.ComponentPropsWithoutRef<'iframe'> {
  library?: RiseLibrary;
  storyId?: string;
  header?: React.ReactNode;
  iframeHeight?: string | number;
  iframeWidth?: string | number;
  sandbox?: string;
}

const StorybookDemo = ({
  library = 'ui-core',
  storyId,
  header,
  iframeHeight,
  iframeWidth = '100%',
  sandbox,
  ...props
}: StorybookDemoProps) => {
  const url = `${storybookUrl}components-${library}-${storyId}`;
  const [open, setOpen] = useState(true);
  const tooltip = open ? 'collapse' : 'expand';

  const headerStyles = `flex items-center justify-between ${
    !open && 'rounded-b-md'
  }`;
  const iconStyles =
    'w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-300 group-hover:dark:text-neutral-300';
  const linkStyles = 'inline-flex items-center gap-1 text-xs';

  const Icon = open ? IconMinus : IconPlus;

  return (
    <div className="mb-[var(--ifm-leading)]">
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
                style={{ height: iframeHeight, width: iframeWidth }}
                {...props}
              />
            </CardContent>
          </Collapsible.Content>
        </Card>
      </Collapsible.Root>
      {/* {sandbox && (
        <div className="mr-1 text-right">
          <a
            href={`${SANDBOX_URL}/${sandbox}`}
            target="_blank"
            rel="noreferrer"
            className={linkStyles}
          >
            <IconExternalLink /> Edit in sandbox
          </a>
        </div>
      )} */}
    </div>
  );
};

export { StorybookDemo };
