import { useCallback, useMemo, useState, useTransition } from 'react';
import { useLocalStorage, useXLSFileUpload } from '@hooks';
import { STORAGE_KEYS } from '@constants';
import {
  type SaveDataInput,
  type SaveDataItem,
  type SettingsSectionData,
  useScreen,
} from '@components';
import type {
  FilterType,
  Item1C,
  MyFileData,
  MyFileMeta,
  NumericSettingId,
  SelectMatchData,
  StockMatchedItem,
  StockMatcherData,
  StockSettings,
} from './StockMatcher.types';
import {
  CONFIRMATION_MESSAGES,
  DEFAULT_EXTRA_COLUMNS_NAMES,
  DEFAULT_SETTINGS,
  EXTRA_COLUMNS_SETTING_ID,
  SETTINGS_SECTIONS,
} from './StockMatcher.constants';
import {
  exportStockToXLSX,
  filterItems,
  getStats,
  matchStock,
  parse1C,
  parseMy,
} from './StockMatcher.helpers';

const splitNames = (value: string) =>
  value.split(',').map((name) => name.trim());

export const useStockMatcherSettings = () => {
  const [settings, setSettings] = useLocalStorage<StockSettings>(
    STORAGE_KEYS.STOCK_MATCHER_SETTINGS,
    { ...DEFAULT_SETTINGS, extraColumnsNames: DEFAULT_EXTRA_COLUMNS_NAMES },
  );

  const settingsSections: SettingsSectionData[] = useMemo(
    () => [
      ...SETTINGS_SECTIONS.map((section) => ({
        ...section,
        settings: section.settings.map(({ id, label }) => ({
          id,
          label,
          type: 'input' as const,
          value: String(settings[id] + 1),
        })),
      })),
      {
        id: 'export',
        title: 'Экспорт',
        settings: [
          {
            id: EXTRA_COLUMNS_SETTING_ID,
            type: 'input',
            label: 'Названия новых колонок (через запятую)',
            value: settings.extraColumnsNames,
          },
        ],
      },
    ],
    [settings],
  );

  const onSettingsSave = useCallback(
    (data: SaveDataItem[]) => {
      const updated = { ...settings };
      data.forEach((item) => {
        const { value } = item as SaveDataInput;
        if (item.id === EXTRA_COLUMNS_SETTING_ID) {
          updated.extraColumnsNames = value;
        } else if (item.id in DEFAULT_SETTINGS) {
          const parsed = Number(value) - 1;
          if (Number.isInteger(parsed) && parsed >= 0) {
            updated[item.id as NumericSettingId] = parsed;
          }
        }
      });
      setSettings(updated);
    },
    [setSettings, settings],
  );

  return { settings, settingsSections, onSettingsSave };
};

export const useStockMatcher = (): StockMatcherData => {
  const { isModalOpen, openModal, closeModal } = useScreen();
  const fileUpload1C = useXLSFileUpload<Item1C[]>();
  const fileUploadMy = useXLSFileUpload<MyFileData>();
  const { settings, settingsSections, onSettingsSave } =
    useStockMatcherSettings();

  const [allResults, setAllResults] = useLocalStorage<StockMatchedItem[]>(
    STORAGE_KEYS.STOCK_MATCHER_RESULTS,
    [],
  );
  const [items1C, setItems1C] = useLocalStorage<Item1C[]>(
    STORAGE_KEYS.STOCK_MATCHER_ITEMS_1C,
    [],
  );
  const [myFileMeta, setMyFileMeta] = useLocalStorage<MyFileMeta>(
    STORAGE_KEYS.STOCK_MATCHER_MY_FILE_META,
    { header: [], totalsColumns: [] },
  );
  const [currentFilter, setCurrentFilterState] = useLocalStorage<FilterType>(
    STORAGE_KEYS.STOCK_MATCHER_FILTER,
    'all',
  );
  const [isFiltering, startFilterTransition] = useTransition();
  const [dropdownAnchor, setDropdownAnchor] = useState<HTMLElement | null>(
    null,
  );
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);

  const filteredItems = useMemo(
    () => filterItems(allResults, currentFilter),
    [allResults, currentFilter],
  );
  const stats = useMemo(() => getStats(allResults), [allResults]);
  const selectedItem = useMemo(
    () => allResults.find((item) => item.id === selectedItemId) ?? null,
    [allResults, selectedItemId],
  );

  const setCurrentFilter = useCallback(
    (filter: FilterType) => {
      startFilterTransition(() => setCurrentFilterState(filter));
    },
    [setCurrentFilterState],
  );

  const handleProcess = useCallback(() => {
    const parsed1C = fileUpload1C.processFiles(parse1C, {
      firstRow: settings.firstRow1C,
      nameColumn: settings.nameColumn1C,
      amountColumn: settings.amountColumn1C,
      priceColumn: settings.priceColumn1C,
    });
    const parsedMy = fileUploadMy.processFiles(parseMy, {
      firstRow: settings.firstRowMy,
      nameColumn: settings.nameColumnMy,
      amountColumn: settings.amountColumnMy,
    });
    if (!parsed1C || !parsedMy) return;

    setItems1C(parsed1C);
    setMyFileMeta({
      header: parsedMy.header,
      totalsColumns: parsedMy.totalsColumns,
    });
    setAllResults(matchStock(parsedMy.items, parsed1C));
    closeModal();
  }, [
    closeModal,
    fileUpload1C,
    fileUploadMy,
    setAllResults,
    setItems1C,
    setMyFileMeta,
    settings,
  ]);

  const handleClear = useCallback(() => {
    if (!confirm(CONFIRMATION_MESSAGES.clear)) return;
    fileUpload1C.clearFiles();
    fileUploadMy.clearFiles();
    setAllResults([]);
    setItems1C([]);
    setMyFileMeta({ header: [], totalsColumns: [] });
    setCurrentFilter('all');
    closeModal();
  }, [
    closeModal,
    fileUpload1C,
    fileUploadMy,
    setAllResults,
    setCurrentFilter,
    setItems1C,
    setMyFileMeta,
  ]);

  const handleOpenDropdown = useCallback(
    ({ anchor, itemId }: SelectMatchData) => {
      setDropdownAnchor(anchor);
      setSelectedItemId(itemId);
    },
    [],
  );

  const handleCloseDropdown = useCallback(() => {
    setDropdownAnchor(null);
    setSelectedItemId(null);
  }, []);

  const updateSelectedItem = useCallback(
    (update: Pick<StockMatchedItem, 'matchType' | 'match'>) => {
      if (selectedItemId === null) return;
      setAllResults(
        allResults.map((item) =>
          item.id === selectedItemId ? { ...item, ...update } : item,
        ),
      );
      handleCloseDropdown();
    },
    [allResults, handleCloseDropdown, selectedItemId, setAllResults],
  );

  const handleSelectMatch = useCallback(
    (item1CId: number) => {
      const match = items1C.find((item) => item.id === item1CId);
      if (match) updateSelectedItem({ matchType: 'manual', match });
    },
    [items1C, updateSelectedItem],
  );

  const handleRemoveMatch = useCallback(
    () => updateSelectedItem({ matchType: 'none', match: null }),
    [updateSelectedItem],
  );

  const handleDownload = useCallback(() => {
    if (allResults.length === 0) {
      alert(CONFIRMATION_MESSAGES.noData);
      return;
    }
    exportStockToXLSX(allResults, myFileMeta.header, myFileMeta.totalsColumns, {
      amountColumn: settings.amountColumnMy,
      extraColumnsNames: splitNames(settings.extraColumnsNames),
    }).catch((error: unknown) => {
      console.error('Failed to export file:', error);
      alert(String(error));
    });
  }, [allResults, myFileMeta, settings]);

  return {
    fileUpload1C,
    fileUploadMy,
    isProcessDisabled: !fileUpload1C.isReady || !fileUploadMy.isReady,
    filteredItems,
    filterApplied: currentFilter !== 'all',
    items1C,
    currentFilter,
    setCurrentFilter,
    showResults: allResults.length > 0,
    handleProcess,
    handleClear,
    handleOpenDropdown,
    handleSelectMatch,
    handleRemoveMatch,
    handleCloseDropdown,
    dropdownAnchor,
    selectedItem,
    stats,
    handleDownload,
    isFiltering,
    isModalOpen,
    openModal,
    closeModal,
    settings: settingsSections,
    onSettingsSave,
  };
};
