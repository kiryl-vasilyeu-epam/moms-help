import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from 'react';
import { useLocalStorage, useXLSFileUpload } from '@hooks';
import { STORAGE_KEYS } from '@constants';
import { idbGet, idbSet } from '@/helpers';
import {
  type SaveDataInput,
  type SaveDataItem,
  type SettingsSectionData,
  useScreen,
} from '@components';
import type {
  CellValue,
  File1CData,
  FilterType,
  FusionItem,
  MatchMemory,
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
  FUSION_ITEMS_DB_KEY,
  SETTINGS_SECTIONS,
} from './StockMatcher.constants';
import {
  exportStockToXLSX,
  filterItems,
  getStats,
  matchStock,
  normalizeName,
  parse1C,
  parseFusion,
  updateSameNameItems,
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
  const fileUpload1C = useXLSFileUpload<File1CData>();
  const fileUploadFusion = useXLSFileUpload<FusionItem[]>();
  const { settings, settingsSections, onSettingsSave } =
    useStockMatcherSettings();

  const [allResults, setAllResults] = useLocalStorage<StockMatchedItem[]>(
    STORAGE_KEYS.STOCK_MATCHER_RESULTS,
    [],
  );
  const [header1C, setHeader1C] = useLocalStorage<CellValue[]>(
    STORAGE_KEYS.STOCK_MATCHER_HEADER_1C,
    [],
  );
  const [memory, setMemory] = useLocalStorage<MatchMemory>(
    STORAGE_KEYS.STOCK_MATCHER_MEMORY,
    {},
  );
  const [currentFilter, setCurrentFilterState] = useLocalStorage<FilterType>(
    STORAGE_KEYS.STOCK_MATCHER_FILTER,
    'all',
  );
  const [fusionItems, setFusionItems] = useState<FusionItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isFiltering, startFilterTransition] = useTransition();
  const [dropdownAnchor, setDropdownAnchor] = useState<HTMLElement | null>(
    null,
  );
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);

  useEffect(() => {
    idbGet<FusionItem[]>(FUSION_ITEMS_DB_KEY)
      .then((items) => setFusionItems(items ?? []))
      .catch((error: unknown) =>
        console.error('Failed to load Fusion items:', error),
      );
  }, []);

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
    setIsProcessing(true);
    // Let the loading state render before the heavy synchronous matching
    setTimeout(() => {
      try {
        const parsed1C = fileUpload1C.processFiles(parse1C, {
          firstRow: settings.firstRow1C,
          nameColumn: settings.nameColumn1C,
        });
        const parsedFusion = fileUploadFusion.processFiles(parseFusion, {
          firstRow: settings.firstRowFusion,
          nameColumn: settings.nameColumnFusion,
          costColumn: settings.costColumnFusion,
          barcodeColumn: settings.barcodeColumnFusion,
        });
        if (!parsed1C || !parsedFusion) return;

        setFusionItems(parsedFusion);
        idbSet(FUSION_ITEMS_DB_KEY, parsedFusion).catch((error: unknown) =>
          console.error('Failed to save Fusion items:', error),
        );
        setHeader1C(parsed1C.header);
        setAllResults(matchStock(parsed1C.items, parsedFusion, memory));
        closeModal();
      } finally {
        setIsProcessing(false);
      }
    }, 0);
  }, [
    closeModal,
    fileUpload1C,
    fileUploadFusion,
    memory,
    setAllResults,
    setHeader1C,
    settings,
  ]);

  const handleClear = useCallback(() => {
    if (!confirm(CONFIRMATION_MESSAGES.clear)) return;
    fileUpload1C.clearFiles();
    fileUploadFusion.clearFiles();
    setAllResults([]);
    setHeader1C([]);
    setFusionItems([]);
    idbSet(FUSION_ITEMS_DB_KEY, []).catch((error: unknown) =>
      console.error('Failed to clear Fusion items:', error),
    );
    setCurrentFilter('all');
    closeModal();
  }, [
    closeModal,
    fileUpload1C,
    fileUploadFusion,
    setAllResults,
    setCurrentFilter,
    setHeader1C,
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

  const applyChoice = useCallback(
    (
      name: string,
      update: Partial<StockMatchedItem>,
      barcode: string | null,
    ) => {
      setAllResults(updateSameNameItems(allResults, name, update));
      const key = normalizeName(name);
      const updatedMemory = { ...memory };
      if (barcode) updatedMemory[key] = barcode;
      else delete updatedMemory[key];
      setMemory(updatedMemory);
    },
    [allResults, memory, setAllResults, setMemory],
  );

  const handleSelectMatch = useCallback(
    (fusionId: number) => {
      const match = fusionItems[fusionId];
      if (!selectedItem || !match) return;
      applyChoice(
        selectedItem.name,
        {
          matchType: 'manual',
          match,
          candidateIds: [match.id],
        },
        String(match.barcode),
      );
      handleCloseDropdown();
    },
    [applyChoice, fusionItems, handleCloseDropdown, selectedItem],
  );

  const handleRemoveMatch = useCallback(() => {
    if (!selectedItem) return;
    applyChoice(
      selectedItem.name,
      { matchType: 'none', match: null, candidateIds: [] },
      null,
    );
    handleCloseDropdown();
  }, [applyChoice, handleCloseDropdown, selectedItem]);

  const handleConfirmMatch = useCallback(
    (itemId: number) => {
      const item = allResults.find(({ id }) => id === itemId);
      if (!item?.match) return;
      const { match } = item;
      applyChoice(
        item.name,
        { matchType: 'manual', match, candidateIds: [match.id] },
        String(match.barcode),
      );
    },
    [allResults, applyChoice],
  );

  const handleDownload = useCallback(() => {
    if (allResults.length === 0) {
      alert(CONFIRMATION_MESSAGES.noData);
      return;
    }
    exportStockToXLSX(
      allResults,
      header1C,
      splitNames(settings.extraColumnsNames),
    );
  }, [allResults, header1C, settings.extraColumnsNames]);

  return {
    fileUpload1C,
    fileUploadFusion,
    isProcessDisabled:
      !fileUpload1C.isReady || !fileUploadFusion.isReady || isProcessing,
    filteredItems,
    filterApplied: currentFilter !== 'all',
    fusionItems,
    currentFilter,
    setCurrentFilter,
    showResults: allResults.length > 0,
    handleProcess,
    handleClear,
    handleOpenDropdown,
    handleSelectMatch,
    handleRemoveMatch,
    handleCloseDropdown,
    handleConfirmMatch,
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
