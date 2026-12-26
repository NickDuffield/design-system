import { layoutStyle, listRole, type LayoutProps } from '../../shared/layout';
import '../../shared/layout.css';
import './Stack.css';

export interface StackProps extends LayoutProps {
  /** Where items sit from side to side. Stretch makes them all fill the width. */
  align?: 'stretch' | 'start' | 'center' | 'end';
}

/** Puts things in a column with even gaps, such as the fields in a form. */
export function Stack({
  gap = 16,
  align = 'stretch',
  as: Element = 'div',
  className,
  style,
  ...props
}: StackProps) {
  const classes = ['ds-layout', 'ds-stack', align !== 'stretch' && `ds-stack--${align}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <Element
      role={listRole(Element)}
      className={classes}
      style={layoutStyle(gap, style)}
      {...props}
    />
  );
}
