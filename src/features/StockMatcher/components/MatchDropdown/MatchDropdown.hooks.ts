import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DROPDOWN_SEARCH_LIMIT,
  FUZZY_MATCH_CONFIG,
} from '../../StockMatcher.constants';
import {
  createSimilarityIndex,
  isAmbiguous,
  normalizeName,
} from '../../StockMatcher.helpers';
import type { FusionItem } from '../../StockMatcher.types';
import type { MatchDropdownProps } from './MatchDropdown.types';

export const useMatchDropdown = ({
  fusionItems,
  selectedItem,
  dropdownAnchor,
  handleSelectMatch,
}: MatchDropdownProps) => {
  const [search, setSearch] = useState('');
  const getScores = useMemo(
    () => createSimilarityIndex(fusionItems),
    [fusionItems],
  );
  const searchIndex = useMemo(
    () =>
      fusionItems.map(
        (item) => `${normalizeName(item.name)} ${String(item.barcode)}`,
      ),
    [fusionItems],
  );

  useEffect(() => {
    setSearch('');
  }, [dropdownAnchor]);

  const hasVariants = !!selectedItem && isAmbiguous(selectedItem);

  const suggestions = useMemo((): FusionItem[] => {
    if (!selectedItem) return [];
    if (hasVariants) {
      return selectedItem.candidateIds
        .map((id) => fusionItems[id])
        .filter(Boolean);
    }
    const { suggestionThreshold, suggestionsLimit } = FUZZY_MATCH_CONFIG;
    return getScores(selectedItem.name)
      .filter(({ score }) => score >= suggestionThreshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, suggestionsLimit)
      .map(({ item }) => item);
  }, [fusionItems, getScores, hasVariants, selectedItem]);

  const searchResults = useMemo(() => {
    const query = normalizeName(search);
    if (!query) return { items: [], total: 0 };
    const items: FusionItem[] = [];
    let total = 0;
    searchIndex.forEach((text, index) => {
      if (!text.includes(query)) return;
      total += 1;
      if (items.length < DROPDOWN_SEARCH_LIMIT) items.push(fusionItems[index]);
    });
    return { items, total };
  }, [fusionItems, search, searchIndex]);

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) =>
      setSearch(event.target.value),
    [],
  );

  const handleOptionClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) =>
      handleSelectMatch(Number(event.currentTarget.dataset.id)),
    [handleSelectMatch],
  );

  return {
    search,
    suggestions,
    hasVariants,
    searchResults,
    isSearching: !!normalizeName(search),
    hasMatch: !!selectedItem?.match,
    selectedMatchId: selectedItem?.match?.id ?? null,
    handleSearchChange,
    handleOptionClick,
  };
};
