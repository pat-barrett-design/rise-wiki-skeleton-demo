import { cn } from '@utils/cn';
import { MetaTable } from './MetaTable';
import { SourceLink } from './SourceLink';
import type { RiseLibrary } from './types';

interface ComponentMetaProps extends React.ComponentPropsWithoutRef<'div'> {
  name: string;
  library?: RiseLibrary;
  importList?: string[];
}

const ComponentMeta = ({
  name,
  library = 'ui-core',
  importList = [name],
  className,
  ...props
}: ComponentMetaProps) => {
  return (
    <div
      className={cn('w-4/5 inline-flex flex-col gap-3 pb-3', className)}
      {...props}
    >
      <MetaTable name={name} library={library} importList={importList} />
      <div>
        <SourceLink name={name} library={library} />
      </div>
    </div>
  );
};

export { ComponentMeta };
