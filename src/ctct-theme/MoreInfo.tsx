import { IconInfoCircle } from '@ctct-theme/Icons';
import * as Popover from '@radix-ui/react-popover';

const MoreInfo = (
  props: React.PropsWithChildren<React.ComponentPropsWithoutRef<'div'>>,
): React.ReactElement => {
  const popoverStyles = `
    min-w-max max-w-min rounded-md p-3 text-left shadow-[0_0_5px_rgba(0,0,0,0.3)] font-normal
    text-white bg-neutral-800 
    dark:text-zinc-700 dark:bg-white
    [&_code]:text-white [&_code]:bg-sky-900 [&_code]:border-sky-200
    [&_code]:dark:text-gray-700 [&_code]:dark:bg-sky-50 [&_code]:!dark:border-sky-700
  `;
  return (
    <Popover.Root {...props}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className="static left-2 w-5 h-5 ml-1 rounded-full inline-flex items-center justify-center"
          aria-label="See more info"
        >
          <IconInfoCircle className="w-5 h-5 text-neutral-500 dark:text-neutral-400 hover:text-neutral-300" />
        </button>
      </Popover.Trigger>
      <Popover.Content side="right" sideOffset={4} className={popoverStyles}>
        <Popover.Arrow
          width={12}
          height={6}
          className="drop-shadow-[0_0_5px_rgba(0,0,0,0.6)] [clip-path:inset(0_-10px_-10px_-10px)] fill-neutral-800 dark:fill-white"
        />
        {props.children}
      </Popover.Content>
    </Popover.Root>
  );
};

export { MoreInfo };
