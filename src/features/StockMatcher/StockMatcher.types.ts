import type { SaveDataItem, SettingsSectionData } from '@components';
import type { FileUploadState } from '@hooks';
import type { DEFAULT_SETTINGS } from './StockMatcher.constants';

export type NumericSettingId = keyof typeof DEFAULT_SETTINGS;
export type StockSettings = typeof DEFAULT_SETTINGS & {
  extraColumnsNames: string;
};

export interface MyFileMeta {
  header: CellValue[];
  totalsColumns: number[];
}

export type MatchType = 'exact' | 'fuzzy' | 'manual' | 'none';
export type FilterType = 'all' | MatchType | 'shortage' | 'duplicate';

export type CellValue = string | number;

export interface Item1C {
  id: number;
  name: string;
  amount: number;
  price: number;
  // How many rows in 1C share the same (normalized) name
  duplicateCount: number;
}

export interface MyItem {
  id: number;
  name: string;
  amount: number;
  cells: CellValue[];
}

export interface MyFileData {
  header: CellValue[];
  items: MyItem[];
  // Column indexes that had numeric values in the original totals row
  totalsColumns: number[];
}

export interface StockMatchedItem extends MyItem {
  matchType: MatchType;
  match: Item1C | null;
}

export interface Parse1CSettings {
  firstRow: number;
  nameColumn: number;
  amountColumn: number;
  priceColumn: number;
}

export interface ParseMySettings {
  firstRow: number;
  nameColumn: number;
  amountColumn: number;
}

export interface ExportStockSettings {
  amountColumn: number;
  extraColumnsNames: string[];
}

export interface StockStats {
  total: number;
  exact: number;
  fuzzy: number;
  manual: number;
  none: number;
  duplicate: number;
}

export interface SelectMatchData {
  anchor: HTMLElement;
  itemId: number;
}

export interface StockMatcherData {
  fileUpload1C: FileUploadState<Item1C[]>;
  fileUploadMy: FileUploadState<MyFileData>;
  isProcessDisabled: boolean;
  filteredItems: StockMatchedItem[];
  filterApplied: boolean;
  items1C: Item1C[];
  currentFilter: FilterType;
  setCurrentFilter: (filter: FilterType) => void;
  showResults: boolean;
  handleProcess: () => void;
  handleClear: () => void;
  handleOpenDropdown: (data: SelectMatchData) => void;
  handleSelectMatch: (item1CId: number) => void;
  handleRemoveMatch: () => void;
  handleCloseDropdown: () => void;
  dropdownAnchor: HTMLElement | null;
  selectedItem: StockMatchedItem | null;
  stats: StockStats;
  handleDownload: () => void;
  isFiltering: boolean;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  settings: SettingsSectionData[];
  onSettingsSave: (data: SaveDataItem[]) => void;
}
