const commonProps = {
  alignOffset: {
    name: 'alignOffset',
    type: 'number',
    defaultValue: '0',
    description:
      'The offset distance in pixels when `align` is `start` or `end`.',
  },
  ariaLabel: {
    name: 'aria-label',
    type: 'string',
    description:
      'By default, screenreaders will announce the content inside the component. If this is not descriptive enough, or you have content that cannot be announced, use aria-label as a more descriptive label.',
  },
  arrowPadding: {
    name: 'arrowPadding',
    type: 'number',
    defaultValue: '0',
    description:
      'The padding between the arrow and the edges of the content. If your content has `border-radius`, this will prevent it from overflowing the corners.',
  },
  asChild: {
    name: 'asChild',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'Indicates if the component should be rendered using the child component instead of the default element.',
  },
  avoidCollisions: {
    name: 'avoidCollisions',
    type: 'boolean',
    defaultValue: 'true',
    description:
      'When `true`, overrides the `side` and `align` preferences to prevent collisions with boundary edges.',
  },
  collisionBoundary: {
    name: 'collisionBoundary',
    type: 'Boundary',
    typeMore: 'Element | null | Array<Element | null>',
    defaultValue: '[]',
    description:
      'The element used as the collision boundary. By default this is the viewport, though you can provide additional element(s) to be included in this check.',
  },
  collisionPadding: {
    name: 'collisionPadding',
    type: 'number | Partial<Record<Side, number>>',
    defaultValue: '0',
    description:
      'The distance in pixels from the boundary edges where collision detection should occur. Accepts a number (same for all sides), or a partial padding object, for example: `{ top: 20, left: 20 }`',
  },
  disabled: {
    name: 'disabled',
    type: 'boolean',
    description:
      'When `true`, prevents the user from interacting with the component.',
  },
  hasError: {
    name: 'hasError',
    type: 'boolean',
    description: 'Indicate that the component should render its error state.',
  },
  hideWhenDetached: {
    name: 'hideWhenDetached',
    type: 'boolean',
    defaultValue: 'false',
    description:
      'When `true`, hides the content when the trigger becomes fully occluded.',
  },
  onCloseAutoFocus: {
    name: 'onCloseAutoFocus',
    type: 'function',
    typeMore: '(event: Event) => void',
    description:
      'Event handler called when focus moves to the trigger after closing. It can be prevented by calling `event.preventDefault`.',
  },
  onEscapeKeyDown: {
    name: 'onEscapeKeyDown',
    type: 'function',
    typeMore: '(event: KeyboardEvent) => void',
    description:
      'Event handler called when the escape key is down. It can be prevented by calling `event.preventDefault()`.',
  },
  onPointerDownOutside: {
    name: 'onPointerDownOutside',
    type: 'function',
    typeMore: '(event: PointerDownOutsideEvent) => void',
    description:
      'Event handler called when pointer down event happens outside the bounds of the component. It can be prevented by calling `event.preventDefault()`.',
  },
  required: {
    name: 'required',
    type: 'boolean',
    description:
      'When `true`, indicates that the user must make a selection before the owning form can be submitted.',
  },
  sideOffset: {
    name: 'sideOffset',
    type: 'number',
    defaultValue: '0',
    description:
      'The distance in pixels that the tooltip should be offset from its trigger.',
  },
  sticky: {
    name: 'sticky',
    type: "'partial' | 'always'",
    defaultValue: 'partial',
    description:
      'The sticky behavior on the align axis. `partial` will keep the content in the boundary as long as the trigger is at least partially in the boundary. `always` will keep the content in the boundary regardless.',
  },
  style: {
    name: 'style',
    type: 'CSSProperties',
    description:
      "Set inline styles, including the component's built-in CSS variables (see below).",
  },
};

function getCommonProp(name: string) {
  return commonProps[name];
}

export { getCommonProp };
