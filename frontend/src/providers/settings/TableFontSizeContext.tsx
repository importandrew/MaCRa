import { useState, type ReactNode } from 'react';
import {
  DEFAULT_TABLE_FONT_SIZE,
  TABLE_FONT_SIZES,
  TABLE_FONT_SIZE_KEY,
  TableFontSizeContext,
  type TableFontSize,
} from './tableFontSizeConstants';

function isTableFontSize(value: string | null): value is TableFontSize {
  return TABLE_FONT_SIZES.some((size) => size === value);
}

// readTableFontSize returns the size chosen on this device, or S. Storage
// blocked (private mode) just falls back to S.
function readTableFontSize(): TableFontSize {
  try {
    const stored = localStorage.getItem(TABLE_FONT_SIZE_KEY);
    if (isTableFontSize(stored)) return stored;
  } catch {
    // Storage blocked: keep the default.
  }
  return DEFAULT_TABLE_FONT_SIZE;
}

export function TableFontSizeProvider({ children }: { children: ReactNode }) {
  const [tableFontSize, setState] = useState<TableFontSize>(readTableFontSize);

  const setTableFontSize = (size: TableFontSize) => {
    try {
      localStorage.setItem(TABLE_FONT_SIZE_KEY, size);
    } catch {
      // Not remembered, but the change still applies until the page reloads.
    }
    setState(size);
  };

  return (
    <TableFontSizeContext value={{ tableFontSize, setTableFontSize }}>
      {children}
    </TableFontSizeContext>
  );
}
