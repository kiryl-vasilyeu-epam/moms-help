import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { PageSwitcher, Screen, SettingsSection } from '@components';
import { Results, UploadSection } from './components';
import { useStockMatcher } from './StockMatcher.hooks';

export const StockMatcher = memo(() => {
  const { t } = useTranslation();
  const {
    fileUpload1C,
    fileUploadFusion,
    isProcessDisabled,
    handleProcess,
    handleClear,
    settings,
    onSettingsSave,
    isModalOpen,
    openModal,
    closeModal,
    showResults,
    ...resultsProps
  } = useStockMatcher();

  return (
    <Screen
      title={t('stockMatcher.title')}
      showSettingsState={!showResults}
      isModalOpen={isModalOpen}
      openModal={openModal}
      closeModal={closeModal}
      settingsState={
        <PageSwitcher
          initialPageIndex={0}
          pages={[
            <UploadSection
              key="upload"
              fileUpload1C={fileUpload1C}
              fileUploadFusion={fileUploadFusion}
              isProcessDisabled={isProcessDisabled}
              handleProcess={handleProcess}
              handleClear={handleClear}
            />,
            <SettingsSection
              key="settings"
              sections={settings}
              onSave={onSettingsSave}
            />,
          ]}
        />
      }
    >
      {showResults && <Results {...resultsProps} />}
    </Screen>
  );
});

StockMatcher.displayName = 'StockMatcher';
