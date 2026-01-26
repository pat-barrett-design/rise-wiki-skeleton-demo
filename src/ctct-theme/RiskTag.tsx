import { cn } from '@utils/cn';
import { MoreInfo } from './MoreInfo';

const RISK_LEVELS = {
  low: {
    description: 'additive, no behavior change',
    style: 'text-green-800 bg-green-100 dark:text-white dark:bg-green-800',
  },
  medium: {
    description: 'behavior change or new constraints',
    style: 'text-yellow-800 bg-yellow-100 dark:text-white dark:bg-yellow-800',
  },
  high: {
    description: 'breaking changes',
    style: 'text-red-800 bg-red-100 dark:text-white dark:bg-red-800',
  },
};

type RiskLevel = keyof typeof RISK_LEVELS;

interface RiskTagProps extends React.ComponentPropsWithoutRef<'span'> {
  level: RiskLevel;
}

const RiskTag = ({ level, className, ...props }: RiskTagProps) => {
  return (
    <div className={cn('flex items-center', className)} {...props}>
      <span
        className={cn(
          'inline-block px-2 py-1 text-xs font-semibold rounded',
          RISK_LEVELS[level].style
        )}
      >
        {level.charAt(0).toUpperCase() + level.slice(1)}
      </span>
      <MoreInfo>{RISK_LEVELS[level].description}</MoreInfo>
    </div>
  );
};

export { RiskTag, type RiskLevel };
