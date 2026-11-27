import type { SaveDataItem, SettingsSectionData } from '@components';
import type { FileUploadState } from '@hooks';
import type { DEFAULT_SETTINGS } from './StockMatcher.constants';

export type MatchType = 'exact' | 'fuzzy' | 'manual' | 'none';
export type FilterType = 'all' | MatchType | 'variants' | 'check';

export type CellValue = string | number;

export type NumericSettingId = keyof typeof DEFAULT_SETTINGS;
export type StockSettings = typeof DEFAULT_SETTINGS & {
  extraColumnsNames: string;
};

export interface Item1C {
  id: number;
  name: string;
  cells: CellValue[];
}

export interface File1CData {
  header: CellValue[];
  items: Item1C[];
}

export interface FusionItem {
  id: number;
  name: string;
  cost: number;
  barcode: CellValue;
}

export interface StockMatchedItem extends Item1C {
  matchType: MatchType;
  match: FusionItem | null;
  // All Fusion items that fit equally well; the first one is used as a match
  candidateIds: number[];
}

// Normalized 1C name -> barcode of the chosen Fusion item
export type MatchMemory = Record<string, string>;

export interface Parse1CSettings {
  firstRow: number;
  nameColumn: number;
}

export interface ParseFusionSettings {
  firstRow: number;
  nameColumn: number;
  costColumn: number;
  barcodeColumn: number;
}

export interface StockStats {
  total: number;
  exact: number;
  fuzzy: number;
  manual: number;
  none: number;
  variants: number;
  check: number;
}

export interface SelectMatchData {
  anchor: HTMLElement;
  itemId: number;
}

export interface StockMatcherData {
  fileUpload1C: FileUploadState<File1CData>;
  fileUploadFusion: FileUploadState<FusionItem[]>;
  isProcessDisabled: boolean;
  filteredItems: StockMatchedItem[];
  filterApplied: boolean;
  fusionItems: FusionItem[];
  currentFilter: FilterType;
  setCurrentFilter: (filter: FilterType) => void;
  showResults: boolean;
  handleProcess: () => void;
  handleClear: () => void;
  handleOpenDropdown: (data: SelectMatchData) => void;
  handleSelectMatch: (fusionId: number) => void;
  handleRemoveMatch: () => void;
  handleCloseDropdown: () => void;
  handleConfirmMatch: (itemId: number) => void;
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
