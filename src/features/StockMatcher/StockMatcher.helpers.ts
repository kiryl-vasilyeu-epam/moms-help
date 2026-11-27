import * as XLSX from 'xlsx-js-style';
import type {
  CellValue,
  File1CData,
  FilterType,
  FusionItem,
  Item1C,
  MatchMemory,
  MatchType,
  Parse1CSettings,
  ParseFusionSettings,
  StockMatchedItem,
  StockStats,
} from './StockMatcher.types';
import {
  EXPORT_COLORS,
  EXPORT_FILE_NAME,
  EXPORT_SHEET_NAME,
  FUZZY_MATCH_CONFIG,
} from './StockMatcher.constants';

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

export const createSimilarityIndex = <T extends { name: string }>(
  items: T[],
) => {
  const itemsTokens = items.map((item) => [...new Set(tokenize(item.name))]);
  const documentFrequency = new Map<string, number>();
  itemsTokens.forEach((tokens) =>
    tokens.forEach((token) =>
      documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1),
    ),
  );
  // Rare words (e.g. product title) weigh more than common ones ("игра", "детская")
  const weight = (token: string) =>
    Math.log(1 + items.length / (documentFrequency.get(token) ?? 0.5));
  const itemsWeights = itemsTokens.map((tokens) =>
    tokens.reduce((sum, token) => sum + weight(token), 0),
  );

  return (name: string) => {
    const query = new Set(tokenize(name));
    const queryWeight = [...query].reduce((sum, t) => sum + weight(t), 0);

    return items.map((item, index) => {
      let intersection = 0;
      itemsTokens[index].forEach((token) => {
        if (query.has(token)) intersection += weight(token);
      });
      const union = queryWeight + itemsWeights[index] - intersection;
      return { item, score: union ? intersection / union : 0 };
    });
  };
};

const getTableWidth = (data: unknown[][], firstRow: number): number =>
  Math.max(
    data[firstRow - 1]?.length ?? 0,
    ...data.slice(firstRow).map((row) => row?.length ?? 0),
  );

export const parse1C = (
  data: unknown[][],
  { firstRow, nameColumn }: Parse1CSettings,
): File1CData => {
  const width = getTableWidth(data, firstRow);
  const header = data[firstRow - 1] ?? [];
  const items: Item1C[] = [];

  for (let i = firstRow; i < data.length; i++) {
    const row = data[i] ?? [];
    const name = String(row[nameColumn] ?? '').trim();
    if (!name) continue;

    items.push({
      id: items.length,
      name,
      cells: Array.from({ length: width }, (_, index) =>
        toCellValue(row[index]),
      ),
    });
  }

  return {
    header: Array.from({ length: width }, (_, index) =>
      toCellValue(header[index]),
    ),
    items,
  };
};

export const parseFusion = (
  data: unknown[][],
  { firstRow, nameColumn, costColumn, barcodeColumn }: ParseFusionSettings,
): FusionItem[] => {
  const items: FusionItem[] = [];

  for (let i = firstRow; i < data.length; i++) {
    const row = data[i] ?? [];
    const name = String(row[nameColumn] ?? '').trim();
    if (!name) continue;

    items.push({
      id: items.length,
      name: name.replace(/\s+/g, ' '),
      cost: parseNumber(row[costColumn]),
      barcode: toCellValue(row[barcodeColumn]),
    });
  }

  return items;
};

const groupBy = (
  items: FusionItem[],
  getKey: (item: FusionItem) => string,
): Map<string, FusionItem[]> => {
  const groups = new Map<string, FusionItem[]>();
  items.forEach((item) => {
    const key = getKey(item);
    if (!key) return;
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  });
  return groups;
};

const withMatch = (
  item: Item1C,
  matchType: MatchType,
  candidates: FusionItem[] = [],
): StockMatchedItem => ({
  ...item,
  matchType,
  match: candidates[0] ?? null,
  candidateIds: candidates.map(({ id }) => id),
});

const sortBySimilarity = (candidates: FusionItem[], name: string) =>
  candidates.length > 1
    ? createSimilarityIndex(candidates)(name)
        .sort((a, b) => b.score - a.score)
        .map(({ item }) => item)
    : candidates;

export const matchStock = (
  items1C: Item1C[],
  fusionItems: FusionItem[],
  memory: MatchMemory,
): StockMatchedItem[] => {
  const byName = groupBy(fusionItems, (item) => normalizeName(item.name));
  const byNameWithoutArticle = groupBy(
    fusionItems,
    (item) => splitArticle(item.name).rest,
  );
  const byArticle = groupBy(
    fusionItems,
    (item) => splitArticle(item.name).article,
  );
  const byBarcode = new Map(
    fusionItems.map((item) => [String(item.barcode), item]),
  );
  let getScores: ReturnType<typeof createSimilarityIndex<FusionItem>> | null =
    null;
  const { autoMatchThreshold, autoMatchMargin } = FUZZY_MATCH_CONFIG;

  return items1C.map((item) => {
    const key = normalizeName(item.name);
    const remembered = memory[key] ? byBarcode.get(memory[key]) : undefined;
    if (remembered) return withMatch(item, 'manual', [remembered]);

    const exact = byName.get(key);
    if (exact) return withMatch(item, 'exact', exact);

    const { article, rest } = splitArticle(item.name);
    const sameName = byNameWithoutArticle.get(rest);
    if (sameName) {
      const sameArticle = sameName.filter(
        (candidate) => splitArticle(candidate.name).article === article,
      );
      if (article && sameArticle.length) {
        return withMatch(item, 'exact', sameArticle);
      }
      return withMatch(item, article ? 'fuzzy' : 'exact', sameName);
    }

    const sameArticle = article ? byArticle.get(article) : undefined;
    if (sameArticle) {
      return withMatch(item, 'fuzzy', sortBySimilarity(sameArticle, item.name));
    }

    getScores ??= createSimilarityIndex(fusionItems);
    let best = { score: 0, item: null as FusionItem | null };
    let second = 0;
    getScores(item.name).forEach(({ score, item: candidate }) => {
      if (score > best.score) {
        second = best.score;
        best = { score, item: candidate };
      } else if (score > second) {
        second = score;
      }
    });
    if (
      best.item &&
      best.score >= autoMatchThreshold &&
      best.score - second >= autoMatchMargin
    ) {
      return withMatch(item, 'fuzzy', [best.item]);
    }

    return withMatch(item, 'none');
  });
};

export const isAmbiguous = (item: StockMatchedItem): boolean =>
  item.candidateIds.length > 1;

// Exact name found several times in Fusion; fuzzy ones stay in the fuzzy group
export const hasOpenVariants = (item: StockMatchedItem): boolean =>
  item.matchType === 'exact' && isAmbiguous(item);

// Confirming such a match turns it into a manual one
export const needsCheck = (item: StockMatchedItem): boolean =>
  !!item.match &&
  item.matchType !== 'manual' &&
  (item.matchType === 'fuzzy' || isAmbiguous(item));

// Applies the same change to every 1C row with the same name (e.g. batches)
export const updateSameNameItems = (
  items: StockMatchedItem[],
  name: string,
  update: Partial<StockMatchedItem>,
): StockMatchedItem[] => {
  const key = normalizeName(name);
  return items.map((item) =>
    normalizeName(item.name) === key ? { ...item, ...update } : item,
  );
};

export const filterItems = (
  items: StockMatchedItem[],
  filter: FilterType,
): StockMatchedItem[] => {
  switch (filter) {
    case 'all':
      return items;
    case 'variants':
      return items.filter(hasOpenVariants);
    case 'check':
      return items.filter(needsCheck);
    default:
      return items.filter((item) => item.matchType === filter);
  }
};

export const getStats = (results: StockMatchedItem[]): StockStats =>
  results.reduce<StockStats>(
    (acc, item) => {
      acc[item.matchType] += 1;
      if (hasOpenVariants(item)) acc.variants += 1;
      if (needsCheck(item)) acc.check += 1;
      return acc;
    },
    {
      total: results.length,
      exact: 0,
      fuzzy: 0,
      manual: 0,
      none: 0,
      variants: 0,
      check: 0,
    },
  );

const solidFill = (rgb: string) => ({
  fill: { patternType: 'solid', fgColor: { rgb } },
});

export const exportStockToXLSX = (
  results: StockMatchedItem[],
  header: CellValue[],
  extraColumnsNames: string[],
): void => {
  const width = header.length + extraColumnsNames.length;
  const data: CellValue[][] = [
    [...header, ...extraColumnsNames],
    ...results.map((item) => [
      ...item.cells,
      item.match?.name ?? '',
      item.match?.cost ?? '',
      item.match?.barcode ?? '',
    ]),
  ];
  const ws = XLSX.utils.aoa_to_sheet(data);

  data.forEach((_, rowIndex) => {
    const item = rowIndex > 0 ? results[rowIndex - 1] : null;
    let style: object | undefined;
    if (rowIndex === 0) style = { font: { bold: true } };
    else if (item && !item.match) style = solidFill(EXPORT_COLORS.notFound);
    else if (item && hasOpenVariants(item)) {
      style = solidFill(EXPORT_COLORS.variants);
    } else if (item && needsCheck(item)) {
      style = solidFill(EXPORT_COLORS.needsCheck);
    }

    for (let column = 0; column < width; column++) {
      const ref = XLSX.utils.encode_cell({ r: rowIndex, c: column });
      ws[ref] ??= { t: 's', v: '' };
      const cell = ws[ref];
      // Prevent barcodes from being shown in scientific notation
      if (typeof cell.v === 'number' && cell.v >= 1e10) cell.z = '0';
      if (style) cell.s = style;
    }
  });

  ws['!cols'] = Array.from({ length: width }, (_, column) => ({
    wch: Math.min(
      Math.max(...data.map((row) => String(row[column] ?? '').length), 10) + 2,
      70,
    ),
  }));

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, EXPORT_SHEET_NAME);

  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear()}`;
  XLSX.writeFile(wb, `${EXPORT_FILE_NAME} (${dateStr}).xlsx`);
};
