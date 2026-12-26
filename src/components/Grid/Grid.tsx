import { layoutStyle, listRole, type LayoutProps } from '../../shared/layout';
import '../../shared/layout.css';
import './Grid.css';

export interface GridProps extends LayoutProps {
  /** The most columns to show. Leave it out to fit as many as there is room for. */
  columns?: number;
  /** How narrow a column can get, in pixels, before the grid drops to fewer columns. */
  minColumnWidth?: number;
}

/** Puts things in equal columns, such as a set of cards. It shows fewer columns on narrow screens by itself. */
export function Grid({
  gap = 16,
  columns,
  minColumnWidth = 240,
  as: Element = 'div',
  className,
  style,
  ...props
}: GridProps) {
  const classes = ['ds-layout', 'ds-grid', columns && 'ds-grid--limited', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Element
      role={listRole(Element)}
      className={classes}
      style={layoutStyle(gap, style, {
        '--ds-grid-min-column': `${minColumnWidth}px`,
        ...(columns ? { '--ds-grid-columns': columns } : {}),
      })}
      {...props}
    />
  );
}
