import { useCallback, useEffect, useMemo, useState } from 'react';
import { FUZZY_MATCH_CONFIG } from '../../StockMatcher.constants';
import {
  createSimilarityIndex,
  normalizeName,
} from '../../StockMatcher.helpers';
import type { MatchDropdownProps } from './MatchDropdown.types';

export const useMatchDropdown = ({
  items1C,
  selectedItem,
  dropdownAnchor,
  handleSelectMatch,
}: MatchDropdownProps) => {
  const [search, setSearch] = useState('');
  const getScores = useMemo(() => createSimilarityIndex(items1C), [items1C]);

  useEffect(() => {
    setSearch('');
  }, [dropdownAnchor]);

  const suggestions = useMemo(() => {
    if (!selectedItem) return [];
    const { suggestionThreshold, suggestionsLimit } = FUZZY_MATCH_CONFIG;
    return getScores(selectedItem.name)
      .filter(({ score }) => score >= suggestionThreshold)
      .sort((a, b) => b.score - a.score)
      .slice(0, suggestionsLimit)
      .map(({ item }) => item);
  }, [getScores, selectedItem]);

  const filteredItems = useMemo(() => {
    const query = normalizeName(search);
    return query
      ? items1C.filter((item) => normalizeName(item.name).includes(query))
      : items1C;
  }, [items1C, search]);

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
    filteredItems,
    showSuggestions: !search && suggestions.length > 0,
    hasMatch: !!selectedItem?.match,
    selectedMatchId: selectedItem?.match?.id ?? null,
    handleSearchChange,
    handleOptionClick,
  };
};
