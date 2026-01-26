import { checkForMd } from '@utils/checkForMd';
import { cn } from '@utils/cn';
import type { ReactNode } from 'react';
import { IconGitPullRequest } from './Icons';

const GIT_URL = 'https://github.roving.com/rise/rise-ui/pull';

interface PullRequestSummaryProps
  extends React.ComponentPropsWithoutRef<'div'> {
  title: string;
  description?: ReactNode;
  pr: number;
}

const PullRequestSummary = ({
  title,
  description,
  pr,
  className,
  children,
  ...props
}: PullRequestSummaryProps) => {
  return (
    <div className={cn('my-6', className)} {...props}>
      <div className="flex gap-2 items-center mb-3 text-xl">
        <a
          href={`${GIT_URL}/${pr}`}
          title="open pull request"
          className="flex gap-1 items-center !no-underline"
          target="_blank"
          rel="noreferrer"
        >
          <IconGitPullRequest className="w-6 h-6" />
          <span>#{pr}:</span>
        </a>
        <h3
          id={`pr-${pr}`}
          className="scroll-mt-[calc(var(--ifm-navbar-height)+0.5rem)]"
        >
          {checkForMd(title)}
          <a href={`#pr-${pr}`} className="hash-link">
            <span className="sr-only">
              Direct link to summary for pull request #{pr}
            </span>
          </a>
        </h3>
      </div>
      {(description || children) && (
        <div className="mb-2">
          {checkForMd(children ? children : description)}
        </div>
      )}
    </div>
  );
};

export { PullRequestSummary };
