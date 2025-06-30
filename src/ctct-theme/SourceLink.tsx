import { IconGit } from '@ctct-theme/Icons';
import type { RiseLibrary } from './types';

const gitUrl =
  'https://github.roving.com/rise/rise-ui/tree/main/libs/shared/%40ctct';

const SourceLink = ({
  name,
  library = 'ui-core',
}: {
  name: string;
  library: RiseLibrary;
} & React.ComponentPropsWithoutRef<'a'>) => {
  const href = `${gitUrl}/${library}/src/components/${name}`;
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 text-sm !no-underline border border-slate-300 dark:border-slate-600 px-2.5 py-1.5 rounded-md"
    >
      <IconGit className="w-5 h-5" />
      View source
    </a>
  );
};

export { SourceLink };
