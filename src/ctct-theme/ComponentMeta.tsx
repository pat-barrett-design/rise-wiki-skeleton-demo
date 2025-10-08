import { cn } from '@utils/cn';
import { FigmaLink } from './FigmaLink';
import { MetaTable } from './MetaTable';
import { SandboxLink } from './SandboxLink';
import { SourceLink } from './SourceLink';
import { StorybookLink } from './StorybookLink';
import type { RiseLibrary } from './types';

interface ComponentMetaProps extends React.ComponentPropsWithoutRef<'div'> {
  name: string;
  library?: RiseLibrary;
  importList?: string[];
  figmaId?: string;
  hasStory?: boolean;
  hasSandbox?: boolean;
}

const ComponentMeta = ({
  name,
  library = 'ui-core',
  importList = [name],
  figmaId,
  hasStory,
  hasSandbox,
  className,
  ...props
}: ComponentMetaProps) => {
  const lcName = name.toLowerCase();
  return (
    <div
      className={cn('w-4/5 inline-flex flex-col gap-3 pb-3', className)}
      {...props}
    >
      <MetaTable name={name} library={library} importList={importList} />
      <div className="flex gap-2">
        <SourceLink name={name} library={library} />
        {figmaId && <FigmaLink node={figmaId} />}
        {hasStory && <StorybookLink library={library} path={lcName} />}
        {/* {hasSandbox && <SandboxLink path={lcName} />} */}
      </div>
    </div>
  );
};

export { ComponentMeta };
