import { cn } from '@utils/cn';
import { cva } from 'class-variance-authority';

type CodeKind = 'block' | 'inline' | 'name';

interface CodeProps extends React.ComponentPropsWithoutRef<'span'> {
  kind?: CodeKind;
}

const highlightStyles =
  'bg-sky-50 text-gray-700 text-xs border border-sky-100 rounded-md';

const kindVariants: Record<CodeKind, string> = {
  block: `${highlightStyles} px-2 py-1`,
  inline: `${highlightStyles} m-px py-0.5`,
  name: 'text-sky-600 font-semibold',
};

const codeVariants = cva(
  'inline-block font-mono [&_pre]:p-0 [&_pre]:bg-transparent',
  {
    variants: {
      kind: kindVariants,
    },
  },
);

const Code = ({ kind = 'block', className, children }: CodeProps) => (
  <span className={cn(codeVariants({ kind }), className)}>{children}</span>
);

export { Code };
