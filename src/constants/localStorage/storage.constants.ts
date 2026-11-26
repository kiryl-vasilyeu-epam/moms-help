export const STORAGE_KEYS = {
  CURRENT_PAGE: 'app:currentPage',
  THEME_MODE: 'app:themeMode',
  CURRENT_LOCALE: 'app:currentLocale',

  ITEMS_MATCHER_RESULTS: 'itemsMatcherResults',
  ITEMS_MATCHER_FILE_FUSION_ITEMS: 'itemsMatcherFileFusionItems',
  ITEMS_MATCHER_FILTER: 'itemsMatcherFilter',
  PARSER_DATA: 'parserData',

  POSSIBLE_1C_DATA_START: 'possible1CDataStart',
  FIRST_ROW_1C: 'firstRow1C',
  NAME_COLUMN_1C: 'nameColumn1C',
  PRICE_COLUMN_1C: 'priceColumn1C',
  AMOUNT_1C: 'amount1C',
  FIRST_ROW_FUSION: 'firstRowFusion',
  BARCODE_COLUMN_FUSION: 'barcodeColumnFusion',
  NAME_COLUMN_FUSION: 'nameColumnFusion',
  PRICE_COLUMN_FUSION: 'priceColumnFusion',
  EXPORT_COLUMNS_NAMES: 'exportColumnsNames',
  ITEMS_MATCHER_EXPORT_DATA_ORDER: 'itemsMatcherExportDataOrder',

  STOCK_MATCHER_RESULTS: 'stockMatcherResults',
  STOCK_MATCHER_ITEMS_1C: 'stockMatcherItems1C',
  STOCK_MATCHER_MY_FILE_META: 'stockMatcherMyFileMeta',
  STOCK_MATCHER_FILTER: 'stockMatcherFilter',
  STOCK_MATCHER_SETTINGS: 'stockMatcherSettings',

  PRICE_MATCHER_TRANSFER_DATA: 'priceMatcherTransferData',
  PRICE_MATCHER_ITEMS_KEY: 'priceMatcherItems',
  PRICE_MATCHER_ORIGINAL_ITEMS_KEY: 'priceMatcherOriginalItems',
  PRICE_MATCHER_USAGE_HISTORY_KEY: 'priceMatcherUsageHistory',
  PRICE_MATCHER_SUM_DRAFTS: 'priceMatcherSumDrafts',
  PRICE_MATCHER_NEW_SUM_ROWS: 'priceMatcherNewSumRows',
  DISCOUNT_PERCENT: 'discountPercent',

  FIRST_ROW_PRICE_MATCHER: 'firstRowPriceMatcher',
  NAME_COLUMN_PRICE_MATCHER: 'nameColumnPriceMatcher',
  PRICE_COLUMN_PRICE_MATCHER: 'priceColumnPriceMatcher',
  AMOUNT_COLUMN_PRICE_MATCHER: 'amountColumnPriceMatcher',

  EXPORT_COLUMN_NAMES_PRICE_MATCHER: 'exportColumnNamesPriceMatcher',
  EXPORT_DATA_ORDER_PRICE_MATCHER: 'exportDataOrderPriceMatcher',
} as const;
