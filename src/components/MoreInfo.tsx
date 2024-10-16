import { IconInfoCircle } from '@components/Icons';
import * as Popover from '@radix-ui/react-popover';

const MoreInfo = (
  props: React.PropsWithChildren<React.ComponentPropsWithoutRef<'div'>>,
): React.ReactElement => (
  <Popover.Root {...props}>
    <Popover.Trigger asChild>
      <button
        type="button"
        className="static left-2 w-5 h-5 ml-1 rounded-full inline-flex items-center justify-center"
        aria-label="See more info"
      >
        <IconInfoCircle className="w-5 h-5 text-gray-500" />
      </button>
    </Popover.Trigger>
    <Popover.Content
      side="right"
      sideOffset={4}
      className="min-w-max max-w-min rounded-md p-3 text-left bg-white shadow-[0_0_5px_rgba(0,0,0,0.3)] font-normal"
    >
      <Popover.Arrow
        width={12}
        height={6}
        className="drop-shadow-[0_0_5px_rgba(0,0,0,0.6)] [clip-path:inset(0_-10px_-10px_-10px)] fill-white"
      />
      {props.children}
    </Popover.Content>
  </Popover.Root>
);

export { MoreInfo };
