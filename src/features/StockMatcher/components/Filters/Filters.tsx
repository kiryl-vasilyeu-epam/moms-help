import { useTranslation } from 'react-i18next';
import { FilterButton } from '@components';
import { useStyles } from '@hooks';
import { stylesheet } from './Filters.styles';
import { FILTERS } from './Filters.constants';
import type { FiltersProps } from './Filters.types';

export const Filters = ({
  currentFilter,
  setCurrentFilter,
  isFiltering,
}: FiltersProps) => {
  const { t } = useTranslation();
  const styles = useStyles(stylesheet);

  return (
    <div css={styles.filterButtons}>
      {FILTERS.map((filter) => (
        <FilterButton
          key={filter.id}
          label={t(filter.label)}
          value={filter.id}
          isActive={currentFilter === filter.id}
          handleClick={setCurrentFilter}
          disabled={isFiltering}
        />
      ))}
    </div>
  );
};
