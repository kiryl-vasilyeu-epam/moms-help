export const FUZZY_MATCH_CONFIG = {
  // Minimal similarity (0..1) to auto-match an item
  autoMatchThreshold: 0.8,
  // Best candidate must beat the second one at least by this value
  autoMatchMargin: 0.15,
  // Minimal similarity to show a candidate on top of the dropdown
  suggestionThreshold: 0.2,
  suggestionsLimit: 5,
};

export const DROPDOWN_SEARCH_LIMIT = 100;

export const EXPORT_COLORS = {
  notFound: 'FF9999',
  needsCheck: 'FFFF00',
  variants: 'CCF2EC',
};

export const FUSION_ITEMS_DB_KEY = 'stockMatcherFusionItems';
export const EXPORT_SHEET_NAME = 'Список';
export const EXPORT_FILE_NAME = 'список 1С с Фьюжн';
export const DEFAULT_EXTRA_COLUMNS_NAMES =
  'Наименование Фьюжн, с/с Фьюжн, Штрихкод Фьюжн';

// Row/column settings are stored 0-based and shown 1-based in the UI
export const DEFAULT_SETTINGS = {
  firstRow1C: 1,
  nameColumn1C: 0,
  firstRowFusion: 1,
  nameColumnFusion: 0,
  costColumnFusion: 2,
  barcodeColumnFusion: 3,
};

export const EXTRA_COLUMNS_SETTING_ID = 'extraColumnsNames';

export const SETTINGS_SECTIONS: {
  id: string;
  title: string;
  settings: { id: keyof typeof DEFAULT_SETTINGS; label: string }[];
}[] = [
  {
    id: '1c',
    title: 'Файл 1С',
    settings: [
      { id: 'firstRow1C', label: 'Номер первой строки с данными' },
      { id: 'nameColumn1C', label: 'Номер колонки с наименованием' },
    ],
  },
  {
    id: 'fusion',
    title: 'Файл Фьюжн',
    settings: [
      { id: 'firstRowFusion', label: 'Номер первой строки с данными' },
      { id: 'nameColumnFusion', label: 'Номер колонки с наименованием' },
      { id: 'costColumnFusion', label: 'Номер колонки с с/с' },
      { id: 'barcodeColumnFusion', label: 'Номер колонки со штрихкодом' },
    ],
  },
];

export const CONFIRMATION_MESSAGES = {
  clear: 'Вы уверены, что хотите очистить все сохраненные данные?',
  noData: 'Нет данных для экспорта',
};
