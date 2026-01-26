import { cn } from '@utils/cn';
import { IconFileLink } from './Icons';

interface CodenameProps extends React.ComponentPropsWithoutRef<'code'> {
  href?: string;
}

const codenameStyles = `inline-block m-0 p-0 bg-transparent border-none 
   text-sky-600 dark:text-sky-300 text-base font-semibold`;
const hoverStyles =
  'group-hover/codename:text-sky-800 group-hover/codename:dark:text-sky-100';

const Codename = ({ href, className, ...props }: CodenameProps) => {
  const Name = (
    <code
      className={cn(codenameStyles, href && hoverStyles, className)}
      {...props}
    />
  );

  const WithLink = (
    <a
      href={href}
      className="inline-flex items-center mb-px gap-1.5 !no-underline group/codename"
      rel="noreferrer"
    >
      {Name}
      <IconFileLink
        className={`w-4 h-4 text-sky-600 dark:text-sky-300 ${hoverStyles}`}
      />
    </a>
  );

  return href ? WithLink : Name;
};

export { Codename };
