import { getStorybookUrl } from '@utils/getStorybookUrl';
import { MetaButtonLink } from './MetaButtonLink';
import type { RiseLibrary } from './types';

const storybookUrl = getStorybookUrl();

const StorybookLink = ({
  library,
  path,
}: {
  library: RiseLibrary;
  path: string;
} & React.ComponentPropsWithoutRef<'a'>) => {
  const href = `${storybookUrl}?path=/docs/components-${library}-${path}--docs`;
  return (
    <MetaButtonLink kind="storybook" href={href}>
      Storybook
    </MetaButtonLink>
  );
};

export { StorybookLink };
