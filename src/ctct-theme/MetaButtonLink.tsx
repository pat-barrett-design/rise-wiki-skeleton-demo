import { IconCode, IconFigma, IconGit, IconStorybook } from '@ctct-theme/Icons';
import { cn } from '@utils/cn';

type ButtonKind = 'git' | 'figma' | 'sandbox' | 'storybook';

const ButtonIcon = ({
  kind,
  ...props
}: { kind?: ButtonKind } & React.ComponentPropsWithoutRef<'svg'>) => {
  if (kind === 'figma') return <IconFigma {...props} />;
  if (kind === 'storybook') return <IconStorybook {...props} />;
  if (kind === 'sandbox') return <IconCode {...props} />;
  return <IconGit {...props} />;
};

const MetaButtonLink = ({
  kind,
  href,
  children,
  className,
  ...props
}: { kind?: ButtonKind } & React.ComponentPropsWithoutRef<'a'>) => {
  const baseClasses =
    'inline-flex items-center gap-2 text-sm !no-underline border border-slate-300 dark:border-slate-600 pl-2.5 pr-3 py-1.5 rounded-md';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseClasses, className)}
      {...props}
    >
      <ButtonIcon kind={kind} className="w-5 h-5" />
      {children}
    </a>
  );
};

export { MetaButtonLink };
