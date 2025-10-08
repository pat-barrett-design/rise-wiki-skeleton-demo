import { MetaButtonLink } from './MetaButtonLink';

const sandboxUrl = 'http://localhost:4200';

const SandboxLink = ({
  path,
}: { path: string } & React.ComponentPropsWithoutRef<'a'>) => {
  const href = `${sandboxUrl}/${path}`;
  return (
    <MetaButtonLink kind="sandbox" href={href}>
      Sandbox
    </MetaButtonLink>
  );
};

export { SandboxLink };
