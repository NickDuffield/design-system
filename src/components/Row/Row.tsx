import { layoutStyle, listRole, type LayoutProps } from '../../shared/layout';
import '../../shared/layout.css';
import './Row.css';

export interface RowProps extends LayoutProps {
  /** Where items sit from top to bottom. Baseline lines up text of different sizes. */
  align?: 'start' | 'center' | 'end' | 'baseline';
  /** Where items sit along the row. Between pushes them apart to fill the width. */
  justify?: 'start' | 'center' | 'end' | 'between';
}

/** Puts things side by side with even gaps, such as a group of buttons. They wrap when they run out of room. */
export function Row({
  gap = 12,
  align = 'center',
  justify = 'start',
  as: Element = 'div',
  className,
  style,
  ...props
}: RowProps) {
  const classes = [
    'ds-layout',
    'ds-row',
    `ds-row--align-${align}`,
    justify !== 'start' && `ds-row--justify-${justify}`,
    className,
  ]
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
