export const FUZZY_MATCH_CONFIG = {
  // Minimal similarity (0..1) to auto-match an item
  autoMatchThreshold: 0.8,
  // Best candidate must beat the second one at least by this value
  autoMatchMargin: 0.15,
  // Minimal similarity to show a candidate on top of the dropdown
  suggestionThreshold: 0.2,
  suggestionsLimit: 5,
};

export const EXPORT_COLORS = {
  notFound: 'FFFF9999',
  shortage: 'FFFFFF00',
  duplicate: 'FFB4DCFF',
};

export const EXPORT_SHEET_NAME = 'Остатки';
export const EXPORT_FILE_NAME = 'список с остатками 1С';
export const DEFAULT_EXTRA_COLUMNS_NAMES = 'Кол-во 1С, Нехватка, с/с 1С';

// Row/column settings are stored 0-based and shown 1-based in the UI
export const DEFAULT_SETTINGS = {
  firstRow1C: 1,
  nameColumn1C: 0,
  amountColumn1C: 1,
  priceColumn1C: 2,
  firstRowMy: 1,
  nameColumnMy: 0,
  amountColumnMy: 1,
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
      { id: 'amountColumn1C', label: 'Номер колонки с количеством' },
      { id: 'priceColumn1C', label: 'Номер колонки с с/с' },
    ],
  },
  {
    id: 'my',
    title: 'Мой файл',
    settings: [
      { id: 'firstRowMy', label: 'Номер первой строки с данными' },
      { id: 'nameColumnMy', label: 'Номер колонки с наименованием' },
      { id: 'amountColumnMy', label: 'Номер колонки с количеством' },
    ],
  },
];

export const CONFIRMATION_MESSAGES = {
  clear: 'Вы уверены, что хотите очистить все сохраненные данные?',
  noData: 'Нет данных для экспорта',
};
