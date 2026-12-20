import { createContext, useContext } from 'react';

// TABLE_FONT_SIZES are the steps of the table text size setting: S is the
// base size, M and L enlarge the seats of the table.
export const TABLE_FONT_SIZES = ['S', 'M', 'L'] as const;

export type TableFontSize = (typeof TABLE_FONT_SIZES)[number];

// STORAGE_KEY keeps the chosen size on this device, like the language.
export const TABLE_FONT_SIZE_KEY = 'tableFontSize';

export const DEFAULT_TABLE_FONT_SIZE: TableFontSize = 'S';

export type TableFontSizeValue = {
  tableFontSize: TableFontSize;
  setTableFontSize: (size: TableFontSize) => void;
};

export const TableFontSizeContext = createContext<TableFontSizeValue | null>(
  null
);

export function useTableFontSize(): TableFontSizeValue {
  const value = useContext(TableFontSizeContext);
  if (!value) {
    throw new Error(
      'useTableFontSize must be used inside TableFontSizeProvider'
    );
  }
  return value;
}
