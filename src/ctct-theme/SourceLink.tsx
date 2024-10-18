import { IconGit } from '@ctct-theme/Icons';

const gitUrl =
  'https://github.roving.com/rise/rise-ui/tree/main/libs/shared/%40ctct/ui-core/src/components';

const SourceLink = ({
  name,
}: { name: string } & React.ComponentPropsWithoutRef<'a'>) => {
  const href = `${gitUrl}/${name}`;
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 mb-6 text-sm !no-underline border border-slate-300 dark:border-slate-600 px-2.5 py-1.5 rounded-md"
    >
      <IconGit className="w-5 h-5" />
      View source
    </a>
  );
};

export { SourceLink };
