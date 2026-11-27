import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@components';
import { useStyles } from '@hooks';
import { Stats } from '../Stats';
import { Filters } from '../Filters';
import { ItemsTable } from '../ItemsTable';
import { MatchDropdown } from '../MatchDropdown';
import { stylesheet } from './Results.styles';
import type { ResultsProps } from './Results.types';

export const Results = memo(
  ({
    stats,
    currentFilter,
    setCurrentFilter,
    isFiltering,
    filteredItems,
    filterApplied,
    fusionItems,
    handleDownload,
    handleOpenDropdown,
    handleConfirmMatch,
    handleSelectMatch,
    handleRemoveMatch,
    handleCloseDropdown,
    dropdownAnchor,
    selectedItem,
  }: ResultsProps) => {
    const { t } = useTranslation();
    const styles = useStyles(stylesheet);

    return (
      <div css={styles.results}>
        <Stats stats={stats} />

        <div css={styles.toolbar}>
          <Filters
            currentFilter={currentFilter}
            setCurrentFilter={setCurrentFilter}
            isFiltering={isFiltering}
          />
          <Button
            variant="outline"
            style={styles.downloadButton}
            onClick={handleDownload}
          >
            📥 {t('stockMatcher.controls.downloadBtn')}
          </Button>
        </div>

        <ItemsTable
          filteredItems={filteredItems}
          filterApplied={filterApplied}
          handleOpenDropdown={handleOpenDropdown}
          handleConfirmMatch={handleConfirmMatch}
        />

        <MatchDropdown
          fusionItems={fusionItems}
          selectedItem={selectedItem}
          dropdownAnchor={dropdownAnchor}
          handleSelectMatch={handleSelectMatch}
          handleRemoveMatch={handleRemoveMatch}
          handleCloseDropdown={handleCloseDropdown}
        />
      </div>
    );
  },
);

Results.displayName = 'Results';
