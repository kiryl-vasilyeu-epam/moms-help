import { useTranslation } from 'react-i18next';
import { TextField } from '@mui/material';
import { Button, Dropdown, Typography } from '@components';
import { useStyles } from '@hooks';
import { MatchOption } from '../MatchOption';
import { useMatchDropdown } from './MatchDropdown.hooks';
import { stylesheet } from './MatchDropdown.styles';
import type { MatchDropdownProps } from './MatchDropdown.types';

export const MatchDropdown = (props: MatchDropdownProps) => {
  const {
    dropdownAnchor,
    selectedItem,
    handleCloseDropdown,
    handleRemoveMatch,
  } = props;
  const { t } = useTranslation();
  const styles = useStyles(stylesheet);
  const {
    search,
    suggestions,
    filteredItems,
    showSuggestions,
    hasMatch,
    selectedMatchId,
    handleSearchChange,
    handleOptionClick,
  } = useMatchDropdown(props);

  return (
    <Dropdown
      anchorEl={dropdownAnchor}
      open={!!dropdownAnchor}
      onClose={handleCloseDropdown}
    >
      <div css={styles.container}>
        <div css={styles.header}>
          <Typography variant="body" bold>
            {t('stockMatcher.dropdown.title')}
          </Typography>
          <Button isSmall variant="close" onClick={handleCloseDropdown} />
        </div>
        <span css={styles.itemName}>{selectedItem?.name}</span>
        {hasMatch && (
          <Button isSmall variant="dangerOutline" onClick={handleRemoveMatch}>
            {t('stockMatcher.dropdown.removeMatch')}
          </Button>
        )}
        <TextField
          type="search"
          label={t('stockMatcher.dropdown.searchPlaceholder')}
          variant="outlined"
          onChange={handleSearchChange}
          value={search}
        />

        <div css={styles.list}>
          {showSuggestions && (
            <>
              <span css={styles.sectionTitle}>
                {t('stockMatcher.dropdown.suggestions')}
              </span>
              {suggestions.map((item, index) => (
                <MatchOption
                  key={`suggestion-${item.id}`}
                  item={item}
                  even={index % 2 === 1}
                  selected={item.id === selectedMatchId}
                  onClick={handleOptionClick}
                />
              ))}
              <span css={styles.sectionTitle}>
                {t('stockMatcher.dropdown.all')}
              </span>
            </>
          )}
          {filteredItems.map((item, index) => (
            <MatchOption
              key={item.id}
              item={item}
              even={index % 2 === 1}
              selected={item.id === selectedMatchId}
              onClick={handleOptionClick}
            />
          ))}
        </div>
      </div>
    </Dropdown>
  );
};
