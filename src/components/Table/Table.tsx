import { useId, type Key, type ReactNode } from 'react';
import '../../shared/shared.css';
import './Table.css';

export interface TableColumn<Row> {
  /** A short name for the column. Each one in a table must be different. */
  id: string;
  /** The text at the top of the column. */
  header: string;
  /** Returns what to show in this column for a row. */
  cell: (row: Row) => ReactNode;
  /** Line numbers up at the end, so that they’re easy to compare. */
  align?: 'start' | 'end';
}

export interface TableProps<Row> {
  /** Says what the table shows. */
  caption: string;
  /** Hides the caption from view, for when a heading already says it. Screen readers still read it out. */
  hideCaption?: boolean;
  /** The columns, in order. The first one names each row. */
  columns: TableColumn<Row>[];
  /** The data, one item for each row. */
  rows: Row[];
  /** Returns something unique to the row, such as an order number. */
  getRowKey: (row: Row) => Key;
  className?: string;
}

/** Shows details in rows and columns so that people can compare them. It scrolls sideways when it doesn’t fit. */
export function Table<Row>({
  caption,
  hideCaption = false,
  columns,
  rows,
  getRowKey,
  className,
}: TableProps<Row>) {
  const captionId = useId();

  return (
    // Focusable, so that people can scroll it with the arrow keys.
    <div
      className={['ds-table', className].filter(Boolean).join(' ')}
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
    >
      <table className="ds-table__table">
        <caption id={captionId} className="ds-table__caption">
          <span className={hideCaption ? 'ds-visually-hidden' : undefined}>{caption}</span>
        </caption>
        <thead>
          <tr>
            {columns.map(({ id, header, align = 'start' }) => (
              <th key={id} scope="col" className="ds-table__header" style={{ textAlign: align }}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={getRowKey(row)} className="ds-table__row">
              {columns.map(({ id, cell, align = 'start' }, index) => {
                const Cell = index === 0 ? 'th' : 'td';
                return (
                  <Cell
                    key={id}
                    scope={index === 0 ? 'row' : undefined}
                    className="ds-table__cell"
                    style={{ textAlign: align }}
                  >
                    {cell(row)}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
