import type ExcelJSModule from 'exceljs';
import type {
  CellValue,
  ExportStockSettings,
  FilterType,
  Item1C,
  MatchType,
  MyFileData,
  MyItem,
  Parse1CSettings,
  ParseMySettings,
  StockMatchedItem,
  StockStats,
} from './StockMatcher.types';
import {
  EXPORT_COLORS,
  EXPORT_FILE_NAME,
  EXPORT_SHEET_NAME,
  FUZZY_MATCH_CONFIG,
} from './StockMatcher.constants';

type ExcelJS = typeof ExcelJSModule;

const parseNumber = (value: unknown): number => {
  if (typeof value === 'number') return value;
  return parseFloat(String(value ?? '').replace(',', '.')) || 0;
};

const toCellValue = (value: unknown): CellValue =>
  typeof value === 'number' ? value : String(value ?? '');

export const normalizeName = (name: string): string =>
  name
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[«»“”„'`]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

// Leading tokens containing a digit are treated as an article, e.g. "2216CA"
const isArticleToken = (token: string): boolean => /\d/.test(token);

const splitArticle = (name: string): { article: string; rest: string } => {
  const tokens = normalizeName(name).split(' ');
  const firstNameToken = tokens.findIndex((token) => !isArticleToken(token));
  if (firstNameToken <= 0) {
    return { article: '', rest: tokens.join(' ') };
  }
  return {
    article: tokens[0].replace(/[^a-zа-я0-9]/g, ''),
    rest: tokens.slice(firstNameToken).join(' '),
  };
};

const tokenize = (name: string): string[] =>
  splitArticle(name)
    .rest.replace(/[^a-zа-я0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean);

export const createSimilarityIndex = (items1C: Item1C[]) => {
  const itemsTokens = items1C.map((item) => new Set(tokenize(item.name)));
  const documentFrequency = new Map<string, number>();
  itemsTokens.forEach((tokens) =>
    tokens.forEach((token) =>
      documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1),
    ),
  );
  // Rare words (e.g. product title) weigh more than common ones ("игра", "детская")
  const weight = (token: string) =>
    Math.log(1 + items1C.length / (documentFrequency.get(token) ?? 0.5));

  return (name: string) => {
    const query = new Set(tokenize(name));
    const queryWeight = [...query].reduce((sum, t) => sum + weight(t), 0);

    return items1C.map((item, index) => {
      let intersection = 0;
      let candidateWeight = 0;
      itemsTokens[index].forEach((token) => {
        const tokenWeight = weight(token);
        candidateWeight += tokenWeight;
        if (query.has(token)) intersection += tokenWeight;
      });
      const union = queryWeight + candidateWeight - intersection;
      return { item, score: union ? intersection / union : 0 };
    });
  };
};

export const parse1C = (
  data: unknown[][],
  { firstRow, nameColumn, amountColumn, priceColumn }: Parse1CSettings,
): Item1C[] => {
  const items: Item1C[] = [];

  for (let i = firstRow; i < data.length; i++) {
    const row = data[i];
    const name = String(row?.[nameColumn] ?? '').trim();
    if (!name) continue;

    items.push({
      id: items.length,
      name,
      amount: parseNumber(row?.[amountColumn]),
      price: parseNumber(row?.[priceColumn]),
      duplicateCount: 1,
    });
  }

  const counts = new Map<string, number>();
  items.forEach((item) => {
    const key = normalizeName(item.name);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  items.forEach((item) => {
    item.duplicateCount = counts.get(normalizeName(item.name)) ?? 1;
  });

  return items;
};

export const parseMy = (
  data: unknown[][],
  { firstRow, nameColumn, amountColumn }: ParseMySettings,
): MyFileData => {
  const header = (data[firstRow - 1] ?? []).map(toCellValue);
  const width = Math.max(
    header.length,
    ...data.slice(firstRow).map((row) => row?.length ?? 0),
  );
  const items: MyItem[] = [];
  let totalsColumns: number[] = [];

  for (let i = firstRow; i < data.length; i++) {
    const row = data[i] ?? [];
    const name = String(row[nameColumn] ?? '').trim();

    if (!name) {
      const numericColumns = row
        .map((cell, index) => (typeof cell === 'number' ? index : -1))
        .filter((index) => index >= 0);
      if (numericColumns.length) totalsColumns = numericColumns;
      continue;
    }

    items.push({
      id: items.length,
      name,
      amount: parseNumber(row[amountColumn]),
      cells: Array.from({ length: width }, (_, index) =>
        toCellValue(row[index]),
      ),
    });
  }

  return {
    header: Array.from({ length: width }, (_, index) => header[index] ?? ''),
    items,
    totalsColumns,
  };
};

const withMatch = (
  item: MyItem,
  matchType: MatchType,
  match: Item1C | null = null,
): StockMatchedItem => ({ ...item, matchType, match });

export const matchStock = (
  myItems: MyItem[],
  items1C: Item1C[],
): StockMatchedItem[] => {
  const byName = new Map<string, Item1C>();
  const byNameWithoutArticle = new Map<string, Item1C>();
  const byArticle = new Map<string, Item1C>();

  // Only the first occurrence is used when the same name repeats in 1C
  items1C.forEach((item) => {
    const name = normalizeName(item.name);
    const { article, rest } = splitArticle(item.name);
    if (!byName.has(name)) byName.set(name, item);
    if (!byNameWithoutArticle.has(rest)) byNameWithoutArticle.set(rest, item);
    if (article && !byArticle.has(article)) byArticle.set(article, item);
  });

  const usedIds = new Set<number>();
  const results = myItems.map((item) => {
    const exact = byName.get(normalizeName(item.name));
    if (exact) {
      usedIds.add(exact.id);
      return withMatch(item, 'exact', exact);
    }

    const { article, rest } = splitArticle(item.name);
    const sameName = byNameWithoutArticle.get(rest);
    if (sameName) {
      usedIds.add(sameName.id);
      const article1C = splitArticle(sameName.name).article;
      const isSameProduct = !article || !article1C || article === article1C;
      return withMatch(item, isSameProduct ? 'exact' : 'fuzzy', sameName);
    }

    const sameArticle = article ? byArticle.get(article) : undefined;
    if (sameArticle) {
      usedIds.add(sameArticle.id);
      return withMatch(item, 'fuzzy', sameArticle);
    }

    return withMatch(item, 'none');
  });

  const getScores = createSimilarityIndex(items1C);
  const { autoMatchThreshold, autoMatchMargin } = FUZZY_MATCH_CONFIG;

  return results.map((item) => {
    if (item.matchType !== 'none') return item;

    const [best, second] = getScores(item.name)
      .filter(({ item: item1C }) => !usedIds.has(item1C.id))
      .sort((a, b) => b.score - a.score);

    if (
      best &&
      best.score >= autoMatchThreshold &&
      best.score - (second?.score ?? 0) >= autoMatchMargin
    ) {
      usedIds.add(best.item.id);
      return withMatch(item, 'fuzzy', best.item);
    }

    return item;
  });
};

export const isShortage = (item: StockMatchedItem): boolean =>
  !!item.match && item.amount > item.match.amount;

export const isDuplicate = (item: StockMatchedItem): boolean =>
  (item.match?.duplicateCount ?? 1) > 1;

export const filterItems = (
  items: StockMatchedItem[],
  filter: FilterType,
): StockMatchedItem[] => {
  switch (filter) {
    case 'all':
      return items;
    case 'shortage':
      return items.filter(isShortage);
    case 'duplicate':
      return items.filter(isDuplicate);
    default:
      return items.filter((item) => item.matchType === filter);
  }
};

export const getStats = (results: StockMatchedItem[]): StockStats =>
  results.reduce<StockStats>(
    (acc, item) => {
      acc[item.matchType] += 1;
      if (isDuplicate(item)) acc.duplicate += 1;
      return acc;
    },
    {
      total: results.length,
      exact: 0,
      fuzzy: 0,
      manual: 0,
      none: 0,
      duplicate: 0,
    },
  );

const columnLetter = (column: number): string => {
  let letter = '';
  let rest = column;
  while (rest > 0) {
    const mod = (rest - 1) % 26;
    letter = String.fromCharCode(65 + mod) + letter;
    rest = Math.floor((rest - 1) / 26);
  }
  return letter;
};

const solidFill = (argb: string) =>
  ({
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb },
    bgColor: { argb },
  }) as const;

export const buildStockWorkbook = (
  ExcelJS: ExcelJS,
  results: StockMatchedItem[],
  header: CellValue[],
  totalsColumns: number[],
  { amountColumn, extraColumnsNames }: ExportStockSettings,
) => {
  const workbook = new ExcelJS.Workbook();
  workbook.calcProperties.fullCalcOnLoad = true;
  const sheet = workbook.addWorksheet(EXPORT_SHEET_NAME, {
    views: [{ state: 'frozen', ySplit: 1 }],
  });

  const width = header.length;
  const qty1CColumn = width + 1;
  const shortageColumn = width + 2;
  const price1CColumn = width + 3;
  const lastColumnLetter = columnLetter(price1CColumn);
  const amountLetter = columnLetter(amountColumn + 1);
  const qty1CLetter = columnLetter(qty1CColumn);

  sheet.addRow([...header, ...extraColumnsNames]).font = { bold: true };

  const getExportValue = (item: StockMatchedItem, column: number): number => {
    if (column === qty1CColumn) return item.match?.amount ?? 0;
    if (column === shortageColumn) {
      return Math.max(0, item.amount - (item.match?.amount ?? 0));
    }
    const value = item.cells[column - 1];
    return typeof value === 'number' ? value : 0;
  };

  results.forEach((item) => {
    const row = sheet.addRow(item.cells);
    const rowNumber = row.number;

    row.eachCell((cell) => {
      // Prevent barcodes from being shown in scientific notation
      if (typeof cell.value === 'number' && cell.value >= 1e10) {
        cell.numFmt = '0';
      }
    });

    if (item.match) {
      row.getCell(qty1CColumn).value = item.match.amount;
      row.getCell(price1CColumn).value = item.match.price;
      row.getCell(price1CColumn).numFmt = '0.00##';
    }

    row.getCell(shortageColumn).value = {
      formula: `MAX(0,${amountLetter}${rowNumber}-${qty1CLetter}${rowNumber})`,
      result: getExportValue(item, shortageColumn),
    };

    if (isDuplicate(item)) {
      for (let column = 1; column <= price1CColumn; column++) {
        row.getCell(column).fill = solidFill(EXPORT_COLORS.duplicate);
      }
    }
  });

  const lastDataRow = results.length + 1;

  if (results.length) {
    const sumColumns = new Set([
      ...totalsColumns.map((column) => column + 1),
      amountColumn + 1,
      qty1CColumn,
      shortageColumn,
    ]);
    const totalsRow = sheet.addRow([]);
    totalsRow.font = { bold: true };
    sumColumns.forEach((column) => {
      const letter = columnLetter(column);
      totalsRow.getCell(column).value = {
        formula: `SUM(${letter}2:${letter}${lastDataRow})`,
        result: results.reduce(
          (sum, item) => sum + getExportValue(item, column),
          0,
        ),
      };
    });

    sheet.addConditionalFormatting({
      ref: `A2:${lastColumnLetter}${lastDataRow}`,
      rules: [
        {
          type: 'expression',
          priority: 1,
          formulae: [`ISBLANK($${qty1CLetter}2)`],
          style: { fill: solidFill(EXPORT_COLORS.notFound) },
        },
        {
          type: 'expression',
          priority: 2,
          formulae: [`$${amountLetter}2>$${qty1CLetter}2`],
          style: { fill: solidFill(EXPORT_COLORS.shortage) },
        },
      ],
    });
  }

  sheet.columns.forEach((column, index) => {
    let maxLength = String(header[index] ?? extraColumnsNames[0] ?? '').length;
    column.eachCell?.({ includeEmpty: false }, (cell) => {
      if (typeof cell.value !== 'object') {
        maxLength = Math.max(maxLength, String(cell.value ?? '').length);
      }
    });
    column.width = Math.min(Math.max(maxLength + 2, 10), 80);
  });

  return workbook;
};

export const exportStockToXLSX = async (
  results: StockMatchedItem[],
  header: CellValue[],
  totalsColumns: number[],
  settings: ExportStockSettings,
): Promise<void> => {
  const { default: ExcelJS } = await import('exceljs');
  const workbook = buildStockWorkbook(
    ExcelJS,
    results,
    header,
    totalsColumns,
    settings,
  );
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear()}`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${EXPORT_FILE_NAME} (${dateStr}).xlsx`;
  link.click();
  URL.revokeObjectURL(url);
};
