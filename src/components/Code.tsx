import { cva } from 'class-variance-authority';
import { cn } from '@utils/cn';

type CodeKind = 'propName' | 'propType';

interface CodeProps extends React.HTMLAttributes<HTMLSpanElement> {
  kind?: CodeKind;
  dangerouslySetInnerHTML?: { __html: string };
}

const kindVariants: Record<CodeKind, string> = {
  propName: 'text-sky-600 font-semibold',
  propType: 'bg-sky-50 text-gray-700 border border-sky-100 px-2 py-1 rounded-md',
};

const codeVariants = cva('inline-block text-xs font-mono', {
  variants: {
    kind: kindVariants,
  },
});

const Code = ({ kind = 'propType', dangerouslySetInnerHTML, children }: CodeProps) =>
  dangerouslySetInnerHTML ? (
    <span
      className={cn(codeVariants({ kind }))}
      dangerouslySetInnerHTML={dangerouslySetInnerHTML ? dangerouslySetInnerHTML : undefined}
    />
  ) : (
    <span className={cn(codeVariants({ kind }))}>{children}</span>
  );

export { Code };
