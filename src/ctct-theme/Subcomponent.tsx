import { Codename } from '@ctct-theme/Codename';
import { ListItem } from '@ctct-theme/List';
import { checkForMd } from '@utils/checkForMd';
import { cn } from '@utils/cn';
import { type VariantProps, cva } from 'class-variance-authority';
import { IconFileLink } from './Icons';

function GitBranchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 256 256"
      {...props}
    >
      <title>branch</title>
      <path
        fill="currentColor"
        d="M236 64a36 36 0 1 0-48 33.94V112a4 4 0 0 1-4 4H96a28 28 0 0 0-4 .29V97.94a36 36 0 1 0-24 0v60.12a36 36 0 1 0 24 0V144a4 4 0 0 1 4-4h88a28 28 0 0 0 28-28V97.94A36.07 36.07 0 0 0 236 64M80 52a12 12 0 1 1-12 12a12 12 0 0 1 12-12m0 152a12 12 0 1 1 12-12a12 12 0 0 1-12 12M200 76a12 12 0 1 1 12-12a12 12 0 0 1-12 12"
      />
    </svg>
  );
}

const levelVariants = cva('', {
  variants: {
    level: {
      1: '',
      2: 'ml-8',
      3: 'ml-16',
    },
  },
});

interface SubcomponentProps extends React.ComponentPropsWithoutRef<'div'> {
  name: string;
  description: React.ReactNode;
  level?: VariantProps<typeof levelVariants>['level'];
  hasProps?: boolean;
}

const Subcomponent = ({
  name,
  description,
  hasProps,
  level,
}: SubcomponentProps) => {
  const link = `#${name.toLowerCase()}`;
  const Name = hasProps ? (
    <Codename href={link}>{name}</Codename>
  ) : (
    <Codename>{name}</Codename>
  );

  const BranchIcon = (
    <GitBranchIcon className="w-5 h-5 justify-self-center text-neutral-500" />
  );

  return (
    <ListItem bullet={BranchIcon} className={cn(levelVariants({ level }))}>
      <>
        {Name}
        <p>{checkForMd(description)}</p>
      </>
    </ListItem>
  );
};

export { Subcomponent };
