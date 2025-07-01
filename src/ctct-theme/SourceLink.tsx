import { MetaButtonLink } from './MetaButtonLink';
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
    <MetaButtonLink kind="git" href={href}>
      Source
    </MetaButtonLink>
  );
};

export { SourceLink };
