import { cva, cx } from 'class-variance-authority';

const FlexBox = ({
  element: Element = 'div',
  col,
  'v-align': vAlign,
  'h-align': hAlign,
  className,
  ...props
}) => {
  const flexbox = cva(['flex w-full'], {
    variants: {
      vAlign: {
        top: ['items-start'],
        center: ['items-center'],
        bottom: ['items-end'],
      },
      hAlign: {
        left: ['justify-start'],
        center: ['justify-center', 'mx-auto'],
        right: ['justify-end'],
        between: ['justify-between'],
      },
      col: {
        true: ['flex-col'],
      },
      gap: {
        1: ['gap-[]'],
      },
    },
  });
  return (
    <Element
      className={cx(
        flexbox({ vAlign: vAlign, hAlign: hAlign, col: col }),
        className
      )}
      {...props}
    ></Element>
  );
};

export default FlexBox;
